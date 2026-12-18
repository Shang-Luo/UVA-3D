"""在空旷场景中飞小圆并广播消息。清空航点后可以自由飞行。"""

from math import cos, sin

elapsed = 0.0


def step(state):
    global elapsed
    commands = {}
    for drone in state["drones"]:
        alt = drone["sensors"].get("alt", {}).get("distance")
        vz = 0.5 if alt is not None and alt < 2 else 0
        commands[drone["id"]] = {
            "velocity": [1.2 * cos(elapsed), 1.2 * sin(elapsed), vz],
            "message": f"巡航 {elapsed:.1f} 秒",
        }
    elapsed += 0.1  # 每次收到控制请求后推进一个控制周期
    return commands
