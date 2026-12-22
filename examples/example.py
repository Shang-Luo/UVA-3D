"""单机示例。朝当前信标直飞，用同一张绕墙飞行题图对比干预开启和关闭。"""

from math import hypot


def step(state):
    drone = state["drones"][0]
    beacon = drone["beacon"]
    if not beacon:
        return {}
    x, y, z = beacon["relative"]
    if beacon["kind"] == "land":
        z = 0
    scale = 1.8 / max(1.8, hypot(x, y, z))
    return {drone["id"]: {"velocity": [x * scale, y * scale, z * scale]}}
