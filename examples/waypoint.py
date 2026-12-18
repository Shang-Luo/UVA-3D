"""单机入门示例。加载「空白网格」后导入这个文件。

按航点顺序飞行。雷达发现前方有障碍时刹停，不会绕路。
遇到降落点时保持悬停。自动触地、复飞请使用单机信标导航。
"""

from math import dist, sqrt

# 每次重置仿真会重新加载文件。一次运行中的多次 step 调用共享此变量。
target = 0


def step(state):
    global target
    drone = state["drones"][0]
    points = state["waypointDetails"]
    position = drone["position"]

    def command(velocity, text):
        return {drone["id"]: {"velocity": velocity, "message": text}}

    stop = [0.0, 0.0, 0.0]
    if not points or target >= len(points):
        return command(stop, "已完成")
    goal = points[target]
    if goal["kind"] == "land":
        return command(stop, "示例仅跟踪中途点")
    distance = dist(goal["position"], position)
    if distance <= goal["radius"]:
        target += 1
        if state["loop"]:
            target %= len(points)
        return command(stop, "进入航点范围")

    # 目标方向与速度都按东、北、上排列。接近目标时减速。
    direction = [(g - p) / distance for g, p in zip(goal["position"], position)]
    speed = min(state["cruise"], 1.2, distance)
    scan = drone["sensors"].get("lidar")
    if not scan:
        return command(stop, "等待激光雷达")

    # 相对雷达的回波转换成相对机身中心的向量。两者使用相同的世界轴。
    offset = [a - b for a, b in zip(scan["origin"], position)]
    for point in scan["points"]:
        v = [a + b for a, b in zip(point, offset)]
        ahead = sum(a * b for a, b in zip(v, direction))
        if 0 < ahead < min(1.8, distance + 0.5):
            lateral = sqrt(sum((a - ahead * b) ** 2 for a, b in zip(v, direction)))
            if lateral < 0.8:
                return command(stop, "前方有障碍")

    return command([speed * a for a in direction], f"前往航点 {target + 1}")
