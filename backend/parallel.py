"""Independent validation environments. Each process owns at most one active flight."""

import asyncio
import multiprocessing
from concurrent.futures import ProcessPoolExecutor
from contextlib import asynccontextmanager
from io import BytesIO
from time import monotonic

from .flight import Flight, Network


def policy_bytes(network):
    # Hand off only the verified model parameters. Never persist uploaded
    # weights or forward a user-supplied checkpoint to a child process.
    if network is None:
        return None
    buf = BytesIO()
    state = {"kind": network.metadata["model"], "model": network.model.state_dict()}
    if network.metadata.get("action_space"):
        state["action_space"] = network.metadata["action_space"]
    network.torch.save(state, buf)
    return buf.getvalue()


class Simulator:
    def __init__(self, request, meta, network):
        self.request = request
        self.meta = meta
        self.network = network
        self.flight = None

    def tick(self, job=None, commands=None):
        if job is not None:
            self.flight = Flight(job, self.request, self.meta, self.network)
            self.next_snapshot = 0
        elif self.flight.advance(commands):
            trace = self.flight.result()
            self.flight = None
            return None, 0, trace, None
        f = self.flight
        state = f.state if self.network is None and f.valid[0] else None
        snapshot = None
        if self.network and job is None and monotonic() >= self.next_snapshot:
            # Throttle before crossing the process boundary. A completed
            # replay still retains every 10 Hz control observation.
            snapshot = f.model_snapshot()
            self.next_snapshot = monotonic() + 0.18
        return state, f.time, None, snapshot


# One executor per slot keeps the model resident across episodes. Physics,
# sensor history and recurrent state are reinitialized for every new job.
def _initialize(request, meta, weights):
    global _simulator
    network = Network(BytesIO(weights)) if weights is not None else None
    _simulator = Simulator(request, meta, network)


def _tick(job, commands):
    return _simulator.tick(job, commands)


@asynccontextmanager
async def simulator(request, meta, network, weights, parallel):
    if parallel == 1:
        # Avoid another interpreter and model load for a single trial.
        sim = Simulator(request, meta, network)

        async def local(job=None, commands=None):
            return await asyncio.to_thread(sim.tick, job, commands)

        yield local
        return

    loop = asyncio.get_running_loop()
    pool = ProcessPoolExecutor(
        max_workers=1,
        mp_context=multiprocessing.get_context("spawn"),
        initializer=_initialize,
        initargs=(request, meta, weights),
    )

    async def remote(job=None, commands=None):
        return await loop.run_in_executor(pool, _tick, job, commands)

    try:
        yield remote
    finally:
        # At most one control interval is in flight. No queued episodes can
        # outlive a stop request, a broken connection or a controller error.
        await asyncio.to_thread(pool.shutdown, wait=True, cancel_futures=True)
