"""单机信标跟踪示例。用空白网格试飞，或添加中途点和降落点。

雷达发现前方有障碍时刹停，不做绕路规划。切换航点、降落和复飞由平台完成。
"""

from math import hypot


def step(state):
    drone = state["drones"][0]
    goal = drone["beacon"]

    def command(velocity, text):
        return {drone["id"]: {"velocity": velocity, "message": text}}

    stop = [0.0, 0.0, 0.0]
    if goal is None:
        return command(stop, "等待信标")

    # 信号和雷达回波均以机身中心为原点，轴向依次为东、北、上。
    dx, dy, dz = goal["relative"]
    if goal["kind"] == "land":
        dz = 0.0  # 飞到降落圆盘上方，平台接管下降。
    distance = hypot(dx, dy, dz)
    if distance <= goal["radius"]:
        return command(stop, "进入航点范围")
    direction = [v / distance for v in (dx, dy, dz)]
    speed = min(1.2, distance)
    scan = drone["sensors"].get("lidar")
    if not scan:
        return command(stop, "等待激光雷达")

    for v in scan["points"]:
        ahead = sum(a * b for a, b in zip(v, direction))
        if 0 < ahead < min(1.8, distance + 0.5):
            lateral = hypot(*(a - ahead * b for a, b in zip(v, direction)))
            if lateral < 0.8:
                return command(stop, "前方有障碍")

    return command([speed * a for a in direction], "正在跟踪信标")
