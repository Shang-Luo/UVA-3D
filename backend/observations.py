"""The only data projection used to call a custom controller."""

import numpy as np

from .beacon import Signal

# New instruments and fields are private by default. The renderer and inspector
# still have the full, original measurements in Engine.readings.
FIELDS = {
    "tof": ("distance",),
    "imu": ("acceleration", "gyro"),
    "flow": ("velocity",),
    "alt": ("distance",),
    "neighbors": ("peers",),
    "radio": ("peers",),
    "uwb": ("peers",),
    "rgb": ("images",),
    "depth": ("images",),
    "mag": ("field",),
    "gps": ("velocity",),  # Never pass the GPS position.
    "baro": (),
    "lidar": (),
}


def beacon_data(signal: Signal):
    return {
        "relative": list(signal.relative),
        "kind": signal.kind,
        "radius": signal.radius,
    }


def body_points(scan, offset):
    # The mounting offset belongs to the scan time, even when the aircraft
    # has moved or tilted between the last scan and the control callback.
    return np.asarray(scan["points"]).reshape(-1, 3) + offset


def observation(name, readings, history, signal, start_z, lidar_offset):
    def project(key, reading):
        out = {"time": reading["time"]}
        for field in FIELDS[key]:
            out[field] = reading[field]
        if key == "lidar":
            out["points"] = body_points(reading, lidar_offset).round(5).tolist()
        elif key == "baro":
            # Absolute pressure would let the controller recover world altitude.
            out["relativeHeight"] = round(reading["height"] - start_z, 6)
        return out

    return {
        "id": name,
        "beacon": beacon_data(signal) if signal is not None else None,
        "sensors": {k: project(k, v) for k, v in readings.items() if k in FIELDS},
        "samples": {
            k: [project(k, v) for v in values]
            for k, values in history.items()
            if k in FIELDS
        },
    }
