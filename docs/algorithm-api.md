# 自定义 Python 飞行算法

在「空白网格」加载场景，打开「算法管理」，下载「航点示例」。点击「导入 .py 文件」，选择文件，点击「应用并重置仿真」，再按播放。也可以用下方的最小示例开始。

- [waypoint.py](../examples/waypoint.py) 逐个飞向中途点，接近航点时减速，激光雷达发现前方障碍时刹停。适合在空白网格上调试。不含绕障和降落控制。
- [patrol.py](../examples/patrol.py) 按仿真时间生成小圆航迹，读取下视测距并广播消息。可在空旷场景中试验多机指令。
- 要体验自动绕障、降落和复飞，请选「单机信标导航」并加载「极限障碍长廊」。[查看实测飞行记录](../README.md#极限障碍长廊)

## 最小可运行示例

保存为 UTF-8 编码的 `climb.py`。此例仅适合上方空旷、已启用下视测距的场景。低于 5 m 时缓慢上升，达到高度后给出零速度。由于惯性，停止位置会略高于阈值。

```python
def step(state):
    commands = {}
    for d in state["drones"]:
        height = d["sensors"].get("alt", {}).get("distance")
        vz = 0.4 if height is not None and height < 5.0 else 0.0
        commands[d["id"]] = {
            "velocity": [0.0, 0.0, vz],
            "message": f"t={state['time']:.1f}",
        }
    return commands
```

只需定义一个同步函数 `step(state)`。每次调用接收所有飞机的状态、返回全部指令。不要写无限循环、读标准输入或自行休眠。一次仿真中的模块变量会保留，可以用来记住上次的位置、当前航点编号或滤波器状态。重置、应用新配置或刷新后会重新初始化。脚本只保存在当前页面的内存里，刷新或从 JSON 恢复场景后需重新导入。

## 调用和刷新频率

|项目|频率|说明|
|---|---:|---|
|物理仿真|200 步/仿真秒|每步 5 ms，更新速度、姿态和碰撞|
|自定义 `step`|10 次/仿真秒|在 0、0.1、0.2… 秒以整组无人机为单位调用，指令连续作用 20 步|
|内置信标制导|10 次/仿真秒|只有选择单机信标模式时运行，以当前信标和激光回波为输入|
|传感器|各自 1 至 200 Hz|逐个配置。默认 IMU 200、光流和下视测距 50、ToF 20、LiDAR 和邻机及无线通信 10 Hz|
|网页渲染|默认上限 60 帧/秒|设置中的帧率开关不会改变仿真步长或控制间隔|

使用 `state["time"]` 和 `state["dt"]` 计时。2 倍速在算力足够时约每现实秒调用 20 次，仿真时间间隔仍为 0.1 秒。首次调用的 `dt` 也是 0.1。暂停会停止推进。单步只前进 5 ms，只有缺少本控制周期的指令时才会调用脚本。

## 输入字典

|字段|内容|
|---|---|
|`time`、`tick`|仿真秒数、累计物理步数，均从 0 开始|
|`physicsHz`、`controlTicks`、`dt`|200、20、0.1 秒。`dt = controlTicks / physicsHz`|
|`drones`|1 至 24 架飞机的列表，每项的字段见下表|
|`waypoints`|所有航点的 `[x, y, z]` 列表，按任务顺序排列|
|`waypointDetails`|与 `waypoints` 等长。每项含 `position`、`kind` 和 `radius`。`transit` 是中途点，`land` 是地面降落点。旧三元坐标按半径 0.4 m 的中途点解析|
|`target`|引擎内置导航使用的零基索引。自定义模式中保持 0，脚本需自行记录和切换目标|
|`cruise`、`loop`|编辑器中的巡航速度和循环开关，自定义模式由脚本决定如何使用|
|`obstacles`|地图真值列表。含 `id`、`kind`、`x,y,z`、`w,d,h` 和可选 `rotation`。尺寸单位 m，旋转单位度|
|`vision`|全局视觉定位，关闭时为 `None`，开启时有 `time` 和按编号索引的 `poses`|

|每架无人机的字段|内容|
|---|---|
|`id`|字符串编号，例如 `"UAV-01"`。用它作为输出键|
|`position`、`velocity`|三维世界位置（m）与速度（m/s），XYZ 依次为东、北、上|
|`rpy`|滚转、俯仰、偏航角，单位 rad。零偏航朝东，正偏航转向北|
|`battery`|剩余电量百分数|
|`sensors`|按传感器名索引的最新一帧。每帧的 `time` 是实际采样时刻，未启用的传感器没有对应键|
|`samples`|轻量机载传感器的样本列表，按传感器名索引。初始时各一组，之后包含上次指令以来的全部新样本|

以默认频率为例，`time=0.1` 时，`d["samples"]["imu"]` 有从 0.005 s 到 0.100 s 的 20 组样本，`flow` 有 5 组，`tof` 有 2 组。低频仪器在某些控制周期内没有新样本，请用 `.get(key, [])`。LiDAR、RGB、深度相机只在 `sensors` 提供最新帧，全局视觉单独读取。传感器采样率高于控制频率时，不能从脚本取回每一帧图像。

### 读取传感器和航点

```python
d = state["drones"][0]
latest = d["sensors"]
front = latest.get("tof", {}).get("distance", {}).get("front")
imu_window = d["samples"].get("imu", [])
peers = latest.get("neighbors", {}).get("peers", [])
messages = latest.get("radio", {}).get("peers", [])
scan = latest.get("lidar")
if scan:
    # 每个回波相对雷达原点，方向已与世界坐标轴对齐，单位 m
    world_points = [
        [a + b for a, b in zip(scan["origin"], p)]
        for p in scan["points"]
    ]
if state["waypointDetails"]:
    goal = state["waypointDetails"][0]
    relative = [a - b for a, b in zip(goal["position"], d["position"])]
```

ToF 按机体的前、后、左、右、上、下索引。未命中时距离为 `None`。邻机的相对位置及速度使用机体系（前、左、上），不能直接作为世界速度输出。详见 [14 种传感器的默认频率与数据格式](../README.md#虚拟传感器参考)。

自定义接口能读取地图、飞行真值和所有航点。若想复现未知地图实验，请跳过 `obstacles`，仅用当前目标的相对向量和雷达回波。内置单机信标导航会由引擎隔离地图和后续航点，自定义模式没有这层隔离，也没有自动切换的 `state["beacon"]`。

## 返回值

```python
return {
    "UAV-01": {"velocity": [1.0, -0.5, 0.2], "message": "ready"},
    "UAV-02": {"velocity": [0.0, 0.0, 0.0]},
}
```

仅返回场景内的编号。以上是两架飞机的例子。第一架向东 1 m/s、向南 0.5 m/s、向上 0.2 m/s，第二架请求悬停。

- `velocity` 必填，恰好三个有限数。每分量先裁剪到 ±12，合速度再限制为 12 m/s。最大加速度 5.5 m/s²。速度会逐渐跟随指令，指令不是位置或电机转速。
- `message` 可省略，最多 256 个字符。双方启用无线模块且距离小于 100 m 时，其他飞机可在下次无线采样的 `radio.peers` 里看到消息。
- 省略某架飞机会给它零速度和空消息。未知编号、无效字段、非有限数或无法转换成 JSON 的对象会报错。要让所有飞机减速至悬停可返回 `{}`。
- 脚本负责目标推进和避障。`land` 在自定义接口中是任务数据。引擎的受控触地、复飞和自动完成判定只在内置信标模式生效。自定义脚本直接向下飞至接触地面会触发碰撞。完成任务后可持续返回零速度并手动暂停。

## 运行环境和底层通信

脚本在浏览器的独立 Web Worker 中由 Pyodide 0.28.3 加载。单文件上限 200,000 字节，使用随附的 Python 标准库。不会自动加载服务器的第三方包、本地文件或其他 .py 文件。初始化上限 30 秒，单次回调上限 2.5 秒。只运行可信代码。

网页导入的脚本不需要自己连接服务器。要从外部程序控制 FastAPI，可按以下顺序使用同一条 WebSocket 连接，每个连接拥有独立仿真。

1. 用 `GET /api/demo/grid` 取得场景 JSON，将 `algorithm` 改为 `"custom"`。连接 `/ws`，发送 `{"scene": 场景对象}`，等待 `loaded` 和 `needControl` 为真。
2. 读取返回帧，发送 `{"steps":20,"commands":{"UAV-01":{"velocity":[0,0,0]}}}`。引擎将推进到下次需要指令的时刻。每次请求允许 0 至 40 步，自定义模式不会跨过缺少指令的控制边界。
3. 仅在 `needControl` 为真时下发下一组指令。这些帧附带每架飞机的 `sensors` 和 `samples`。如果收到 `contact` 或 `error`，先检查碰撞或错误。网页会用场景补充 `waypoints`、`waypointDetails`、`obstacles`、`cruise`、`loop`，另算 `dt`。直接使用 WebSocket 时需要自己补充这些字段。

实现位置见 [状态封装](../src/client.ts)、[Python 加载器](../public/algorithm.js)、[指令及动力学](../backend/engine.py)、[采样逻辑](../backend/sensors.py) 和 [FastAPI 入口](../backend/main.py)。
