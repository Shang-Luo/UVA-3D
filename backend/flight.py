"""Headless evaluation. Spectator data is collected after control, never sent to step."""

import base64
import math

import numpy as np
from pydantic import ValidationError

from backend.engine import MAX_ACCEL, Command, limited
from training.adapter import RANGE
from training.brake import Brake
from training.env import SPEED, Env
from training.safety import (
    ACC_XY,
    ACC_Z,
    MAX_XY,
    MAX_Z,
    STEP,
    _approach,
    _clearance,
    _desired,
    _slew,
    protect,
)

from .catalog import checkpoint_metadata, preview


def compact(value):
    return np.asarray(value, dtype=float).round(5).tolist()


def activation(vector):
    """Display only. Preserve the sign and peak of each layer in a short trace."""
    values = vector.detach().numpy()
    peak = float(np.abs(values).max())
    if not math.isfinite(peak):
        raise ValueError("模型内部激活含非有限数")
    codes = np.rint(values / (peak or 1) * 127).astype(np.int8)
    return {"peak": peak, "i8": base64.b64encode(codes.tobytes()).decode("ascii")}


class Network:
    """Load PyTorch lazily when a checkpoint is imported or selected."""

    def __init__(self, path):
        import torch

        from training.model import project, project_acceleration
        from training.runtime import policy_load, tensor_obs

        torch.set_num_threads(1)
        self.torch, self.tensor = torch, tensor_obs
        self.model, data = policy_load(path, "cpu")
        self.metadata = checkpoint_metadata(data)
        self.acceleration = self.model.acceleration
        self.velocity40 = self.model.velocity40
        self.project = project_acceleration if self.acceleration else project
        if not all(torch.isfinite(p).all() for p in self.model.parameters()):
            raise ValueError("权重中含非有限数")

    def predict(self, features, hidden, *, record=True):
        with self.torch.inference_mode():
            obs = self.tensor({k: v[:, None] for k, v in features.items()}, "cpu")
            out = self.model(obs, hidden)
            details = {}
            if record:
                # The validation environment controls one aircraft. h_seq is
                # the actual policy input, including for feed-forward models
                # whose h_next is just zeros.
                details = {
                    "mu": compact(out["mu"][0, 0].numpy()),
                    "value": round(out["value"][0, 0].item(), 5),
                    "risk": round(out["risk_logit"][0, 0].sigmoid().item(), 6),
                    "activations": {
                        "lidar": activation(out["z_lidar"][0, 0]),
                        "temporal": activation(out["h_seq"][0, 0]),
                    },
                }
            return (
                self.project(out["mu"][:, 0]).numpy(),
                out["h_next"],
                details,
            )


class Flight(Env):
    def __init__(self, job, request, meta, network=None):
        self.key, self.seed = job
        self.network = network
        self.meta = meta
        request = request.for_policy(network)
        self.safety = request.safety
        self.rate_limit = request.rate_limit
        super().__init__(
            max_steps=request.seconds * 10,
            acceleration=getattr(network, "acceleration", False),
            velocity40=getattr(network, "velocity40", False),
            scene=request.problem.scene()
            if request.problem
            else preview(self.key, self.seed),
        )
        self.hidden = None
        self.brake = Brake()
        self.frames = []
        self.scans = []
        self._indices = {}
        self.reward = 0.0
        self.proposal = None
        self.message = ""
        self.observation = self.reset(self.seed)
        self.record()

    def _deliver(self, i, drone, switched):
        # Capture the unmodified public API. Env adds a beacon timestamp internally.
        self.state = {
            "drones": [
                dict(drone, beacon=drone["beacon"].copy() if drone["beacon"] else None)
            ]
        }
        return super()._deliver(i, drone, switched)

    def _dispatch(self, executed):
        super()._dispatch(executed)
        if not self.network and self.valid[0]:
            self.engine.messages[0] = self.message

    def _resolve(self, i, action):
        obs = self.states[i]
        if self.network:
            desired = _desired(action, obs)
            raw = obs.rotation @ (action * SPEED) if obs.locked else np.zeros(3)
            self.proposal.update(
                locked=bool(obs.locked),
                action=compact(action),
                desired=compact(desired),
                world_clipped=bool(
                    np.linalg.norm(raw[:2]) > MAX_XY + 1e-6
                    or abs(raw[2]) > MAX_Z + 1e-6
                ),
            )
        else:
            # Python velocities are ENU metres per second, never neural actions.
            desired = action.copy()
        previous = self.previous[i]
        slewed = _slew(desired, previous) if self.rate_limit else desired
        if self.rate_limit and not self.network and np.linalg.norm(slewed) > 12:
            # Independent XY and Z steps can leave the script's speed sphere
            # in a fast turn. Interpolate along its chord to obey both limits.
            delta = desired - previous
            steps = max(
                1.0,
                np.linalg.norm(delta[:2]) / (STEP * ACC_XY),
                abs(delta[2]) / (STEP * ACC_Z),
            )
            slewed = previous + delta / steps
        command = (
            _approach(slewed, obs) if self.network and not self.velocity40 else slewed
        )
        self.proposal.update(
            slewed=compact(slewed),
            slew=bool(np.linalg.norm(desired - slewed) > 1e-5),
            approach=bool(np.linalg.norm(slewed - command) > 2e-5),
        )
        if self.safety and self.velocity40:
            # When the operator enables slew limiting, check the velocity
            # that will actually be sent, including residual motion.
            body = command @ obs.rotation if self.rate_limit else action * SPEED
            _, reason = self.brake.apply(body, obs)
            return (
                command,
                np.zeros_like(command) if reason else command,
                reason,
                _clearance(obs.points, obs.peers),
            )
        if self.safety:
            return protect(command, obs)
        return command, command, "", _clearance(obs.points, obs.peers)

    def python_command(self, commands):
        name = self.ids[0]
        if not isinstance(commands, dict) or set(commands) - {name}:
            raise ValueError(f"step 应返回以 {name} 为键的字典，或空字典")
        try:
            cmd = (
                Command.model_validate(commands[name])
                if name in commands
                else Command(velocity=(0, 0, 0))
            )
        except ValidationError as exc:
            err = exc.errors(include_input=False)[0]
            raise ValueError(f"step 返回值无效 · {err['loc']} · {err['msg']}") from exc
        self.message = cmd.message
        velocity = limited(np.clip([cmd.velocity], -12, 12), 12)
        self.proposal = {
            "requested": list(cmd.velocity),
            "locked": True,
            "world_clipped": not np.allclose(
                velocity[0], cmd.velocity, rtol=0, atol=1e-6
            ),
            "desired": compact(velocity[0]),
        }
        return velocity

    def advance(self, commands=None):
        self.proposal = None
        if self.network:
            if self.velocity40 and not self.valid[0]:
                self.brake.active = False
            action, self.hidden, proposal = self.network.predict(
                self.observation, self.hidden
            )
            if self.valid[0]:
                self.proposal = proposal
                if self.acceleration:
                    proposal.update(
                        locked=bool(self.states[0].locked), action=compact(action[0])
                    )
        elif self.valid[0]:
            action = self.python_command(commands)
        else:
            action = np.zeros((1, 3))
        self.observation, reward, end, cut, info = super().step(action)
        self.reward += float(reward.sum())
        self.record(info)
        self.info = info
        return end or cut

    def record(self, info=None):
        eng = self.engine
        mission = eng.missions[0]
        obs = self.states[0]
        if self.network:
            features = obs.features
            hits = (
                features["lidar"][features["lidar_mask"], :3] * RANGE @ obs.rotation.T
            )
        else:
            scan = self.state["drones"][0]["sensors"].get("lidar", {})
            hits = np.asarray(scan.get("points", [])).reshape(-1, 3)
        data = np.rint(hits * 500).astype("<i2").tobytes()
        if data not in self._indices:
            self._indices[data] = len(self.scans)
            self.scans.append(base64.b64encode(data).decode("ascii"))
        frame = {
            "t": info["time"] if info else self.time,
            "pos": compact(eng.pos),
            "vel": compact(eng.vel),
            "rpy": compact(eng.rpy),
            "target": mission.target,
            "phase": mission.phase,
            "hits": len(hits),
            "scan": self._indices[data],
            "distance": round(math.hypot(*mission.signal(eng.pos[0]).relative), 5),
        }
        if info:
            distance = float(info["clearance"][0])
            frame.update(
                command=compact(info["command"][0]),
                executed=compact(info["executed"][0]),
                reason=info["reason"][0],
                clearance=round(distance, 4) if math.isfinite(distance) else None,
            )
            if self.proposal is not None:
                frame["decision"] = self.proposal
            if self.acceleration:
                frame["applied_ticks"] = info["applied_ticks"]
        self.frames.append(frame)

    def model_snapshot(self):
        # Each decision consumes the scan at the start of the control interval.
        source, frame = self.frames[-2:]
        return {
            "t": source["t"],
            "hits": source["hits"],
            "scan": self.scans[source["scan"]],
            "decision": frame.get("decision"),
            "executed": frame["executed"],
        }

    def result(self):
        positions = np.array([f["pos"][0] for f in self.frames])
        interventions = [f["t"] for f in self.frames if f.get("reason")]
        clearances = [
            f["clearance"] for f in self.frames if f.get("clearance") is not None
        ]
        stats = {
            k: self.info[k]
            for k in (
                "success",
                "collision",
                "interrupted",
                "blocked",
                "timeout",
                "time",
            )
        }
        stats.update(
            case=self.key,
            seed=self.seed,
            steps=self.steps,
            passed=int(self._progress()[0]),
            final_distance=self.frames[-1]["distance"],
            reward=self.reward,
            route_length=round(
                float(np.linalg.norm(np.diff(positions, axis=0), axis=1).sum()), 3
            ),
            interventions=len(interventions),
            first_intervention=next(iter(interventions), None),
            min_clearance=min(clearances, default=None),
        )
        return {
            "stats": stats,
            "scene": self.engine.cfg.model_dump(mode="json"),
            "contact": self.engine.contact,
            "frames": self.frames,
            "scans": self.scans,
            "scan_format": "base64/xyz-enu-relative/int16le/0.002m",
            "safety": self.safety,
            "rate_limit": self.rate_limit,
            "algorithm": self.meta,
            "limits": {"max_accel": MAX_ACCEL, "step": STEP}
            if self.acceleration
            else {
                "xy": MAX_XY if self.network else 12,
                "z": MAX_Z if self.network else 12,
                "acc_xy": ACC_XY,
                "acc_z": ACC_Z,
                "step": STEP,
            },
        }
