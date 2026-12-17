"""所有无人机沿相同的小圆飞行，保留起始间距。"""

from math import cos, sin


def step(state):
    t = state["time"]
    commands = {}
    for drone in state["drones"]:
        alt = drone["sensors"].get("alt", {}).get("distance")
        vz = 0.5 if alt is not None and alt < 2 else 0
        commands[drone["id"]] = {
            "velocity": [1.2 * cos(t), 1.2 * sin(t), vz],
            "message": "t=%.1f" % t,
        }
    return commands
