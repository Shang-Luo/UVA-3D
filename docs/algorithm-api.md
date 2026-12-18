# 自定义 Python 算法接口

自定义算法负责根据传感器和当前信标决定飞行速度。平台负责判断航点到达、切换目标、降落、复飞和结束任务。脚本收到的观测与三维界面使用的遥测分开生成。

## 快速试飞

1. 加载「空白网格」，在「任务航点」设置中途点和降落点。想观察复飞，在降落点之后再添加一个航点。
2. 打开「算法管理」，下载「航点示例」，点击「导入 .py 文件」，选择下载的文件并应用。
3. 按播放。在左栏查看当前信标和接管阶段，在右栏查看遥测。

[waypoint.py](../examples/waypoint.py) 根据当前信标飞行，利用雷达判断前方是否需要刹停。它没有实现绕路规划。[patrol.py](../examples/patrol.py) 展示多机速度控制与消息广播，适合清空航点后在空旷场景试飞。

## 最小可运行示例

保存为 UTF-8 编码的 `follow.py`。此例限单机，在没有障碍的场景中使用。它向中途点飞行，遇到降落点时只控制水平接近，进入圆盘上方后由平台接管。

```python
from math import hypot


def step(state):
    drone = state["drones"][0]
    goal = drone["beacon"]
    if goal is None:
        return {}

    dx, dy, dz = goal["relative"]
    if goal["kind"] == "land":
        dz = 0.0

    # 合速度最高 1 m/s，接近目标时减速。
    scale = max(1.0, hypot(dx, dy, dz))
    return {drone["id"]: {"velocity": [dx / scale, dy / scale, dz / scale]}}
```

入口是同步函数 `step(state)`。每次调用处理整组飞机。请直接返回指令，不用写主循环、读标准输入或休眠。模块变量在同一次运行中保留，包括自动起降期间。重置或应用新配置会重新初始化。脚本仅保存在当前页面内存里，刷新或导入 JSON 后请重新导入。

## 输入

`state` 的唯一顶层字段是 `drones`。每架飞机只有 `id`、`beacon`、`sensors`、`samples` 四项。下方展示只开启 LiDAR 和下视测距时的一次简化观测。

```json
{
  "drones": [
    {
      "id": "UAV-01",
      "beacon": {
        "relative": [1.5, 6.0, -2.5],
        "kind": "land",
        "radius": 1.2
      },
      "sensors": {
        "lidar": {"time": 0.0, "points": [[0.0, 0.0, -2.5], [1.2, 4.0, 0.3]]},
        "alt": {"time": 0.0, "distance": 2.5}
      },
      "samples": {
        "alt": [{"time": 0.0, "distance": 2.5}]
      }
    }
  ]
}
```

|字段|含义|
|---|---|
|`id`|飞机编号，作为返回指令的键|
|`beacon.relative`|从当前机身中心指向当前航点中心的向量 `[dx, dy, dz]`，单位 m。轴向依次为东、北、上。降落点在地面，所以飞行时它的 dz 通常为负|
|`beacon.kind`|`transit` 为中途点，`land` 为降落点|
|`beacon.radius`|中途点的球体半径或降落圆盘的水平半径，单位 m|
|`sensors`|按传感器名索引的最新读数，每项有以仿真秒为单位的采样时间 `time`|
|`samples`|最近一个控制周期的轻量传感器采样历史，按时间排列。激光雷达和相机仅提供最新帧|

**信标可能为 `None`。** 无航点时允许自由飞行。在多机任务中，平台正在接管或已完成任务的飞机仍保留传感器观测，信标为 `None`，平台忽略该机的速度指令。每架飞机根据自己的到达情况独立切换目标，同一时刻的当前信标可能不同。

### 数据边界与旧脚本迁移

|旧用法|新用法|
|---|---|
|`state["waypoints"]`、`waypointDetails`、`target`|读取 `drone["beacon"]`。无需维护目标编号，也无法查询后续航点|
|`goal["position"] - drone["position"]`|直接取 `drone["beacon"]["relative"]`|
|`state["obstacles"]`|利用 LiDAR、ToF 等实际回波感知障碍|
|`drone["position"]`、`velocity`、`rpy`、`battery`|移除机体真值。可按需开启光流、IMU、磁力计等传感器估计运动|
|`lidar.origin + point`|直接使用 `lidar.points`。每个点已经相对于采样时的机身中心，并按东、北、上排列，雷达安装偏移已计入|
|GPS、气压计、全局视觉|GPS 只保留 `velocity`。气压计只提供相对起始高度的 `relativeHeight`，不提供绝对气压和海拔。外部视觉位姿仅供界面查看。相同限制适用于采样历史|
|顶层 `time`、`dt`、`tick`、`physicsHz`、`controlTicks`|使用读数的 `time` 计算实际时间差。连续导航时控制周期为 0.1 秒，跨自动起降时可能间隔更长|
|`cruise`、`loop`|速度由脚本计算。循环由平台按场景设置执行|

界面仍可查看完整遥测、地图和传感器原始输出。打开传感器详情不会改变算法输入。允许算法用多次观测自行累积局部点云、估计相对位移。航点切换后，两个不同信标的向量差无法直接作为自身位移。

### 常用传感器

```python
d = state["drones"][0]
s = d["sensors"]
points = s.get("lidar", {}).get("points", [])
front = s.get("tof", {}).get("distance", {}).get("front")
height = s.get("alt", {}).get("distance")
imu_window = d["samples"].get("imu", [])
peers = s.get("neighbors", {}).get("peers", [])
messages = s.get("radio", {}).get("peers", [])
```

未启用的仪器没有对应键，测距未命中时为 `None`。邻机的 `position` 和 `velocity` 是前、左、上机体系中的**相对量**，不能直接作为世界轴速度输出。下视测距从机身中心量到正下方首个表面。相机图像为 `images[方向]`。详见 [传感器频率和原始输出表](../README.md#虚拟传感器参考)。

## 返回指令

返回字典，以现有飞机编号为键。下面是两架飞机的示例。

```python
return {
    "UAV-01": {"velocity": [1.0, -0.5, 0.2], "message": "ready"},
    "UAV-02": {"velocity": [0.0, 0.0, 0.0]},
}
```

- `velocity` 是三个有限数，依次是向东、向北、向上的目标速度，单位 m/s。上例第一架向东 1 m/s、向南 0.5 m/s、向上 0.2 m/s。每分量先裁剪到 ±12，合速度再限制为 12 m/s。加速度上限为 5.5 m/s²，速度不会瞬时改变。
- `message` 可选，最多 256 个字符。双方无线模块都已开启且距离小于 100 m 时，接收方可在下次无线采样时通过 `radio.peers` 读取消息。
- 省略的飞机接收零速度和空消息。返回 `{}` 会使所有交给脚本控制的飞机减速至悬停。未知编号、额外字段、非有限数或无法转成 JSON 的对象会报错。

## 控制节奏和平台接管

- 物理仿真为 **200 Hz**，每步 5 ms。导航和自由飞行时通常从仿真时间 0 开始，每 20 步调用一次脚本，即 **10 Hz**。渲染帧率和播放倍速不会改变这个仿真时间间隔。
- 各传感器独立采样。默认 IMU 200 Hz、光流和下视测距 50 Hz、ToF 20 Hz、LiDAR 和邻机及无线通信 10 Hz。初始各有一组样本。每个完整的 0.1 秒窗口中，IMU 有 20 组，光流有 5 组，ToF 有 2 组。低频仪器可能没有新样本。
- 中途点按三维球判断。进入范围后立即切换并清除旧目标指令。最后一个中途点完成后停机。旧格式的三元坐标按半径 0.4 m 的中途点处理。
- 降落点按水平圆盘判断。脚本负责安全接近，飞到圆盘上方后平台接管制动、对正、下降和触地。落稳至少 1 个仿真秒后，若有下一点则垂直起飞，通常升至 2.5 m，下一中途点更低时按该点高度起飞。无下一点则保持着陆。开启循环且存在多个航点时，末点接回首点。
- 只要仍有飞机需要脚本控制，平台就继续调用 `step`。当所有飞机都在自动阶段时暂停回调，物理仿真和传感器继续运行，复飞后自动恢复。恢复时 `samples` 只保留最近一个控制周期。全体完成后结束任务。
- 自动起降会检查可用的激光回波。垂直通道受阻时可能暂停。未开启 LiDAR 时仍保留物理碰撞检测。多架飞机共享同一组航点，脚本需要安排间距与抵达时机，避免同时占用同一落点。

## 运行环境与 WebSocket

脚本在浏览器的 Web Worker 里由 Pyodide 0.28.3 加载。单文件上限 200,000 字节，使用随附的 Python 标准库。初始化上限 30 秒，单次回调上限 2.5 秒。Worker 的网络请求仅允许加载本站 `/python/` 里的运行时资源。请只导入可信代码。

网页导入的脚本无需建立网络连接。外部程序使用 `/ws` 时，每条连接拥有独立仿真。以下流程供控制端和场景加载端分离使用。

1. 加载端将自定义场景的 `algorithm` 设为 `"custom"`，发送包含 `scene` 对象的请求。
2. 应答的 `needControl` 为真时，**只把 `reply["control"]` 传给 `step`**。发送 `{"steps":20,"commands":{"UAV-01":{"velocity":[0,0,0]}}}`。每次可请求 0 至 40 步，平台在下一个需要指令的边界停下。
3. 自动起降或一个控制周期尚未结束时，`needControl` 为假，继续发送 `{"steps":20}`，不要发送指令。出现 `finished`、`blocked`、`contact` 或 `error` 时停止推进。
4. 自定义模式的 `/ws` 不返回观测界面的绝对位置、检查器数据或航点编号。三维界面使用单独的 `/ws/view` 获取渲染数据，未将整帧发给 Python。自行部署反向代理时请同时转发两条 WebSocket 路径。

接口约束适用于平台传给算法的数据。管理场景的程序和界面仍然能查看自己加载的场景，不能将整个仿真服务视为面向恶意代码的安全隔离环境。

实现见 [观测筛选](../backend/observations.py)、[任务接管](../backend/mission.py)、[动力学与指令](../backend/engine.py)、[WebSocket](../backend/main.py)、[传感器](../backend/sensors.py)、[前端调用](../src/client.ts) 和 [Python Worker](../public/algorithm.js)。
