# AeroSwarm 无人机集群仿真平台

适用于集群算法、队形、感知数据接口和航线的桌面实验。FastAPI + NumPy 负责时间推进、运动、碰撞和采样。React + TypeScript + Three.js 负责编辑与渲染。WebSocket 的每个连接拥有独立仿真。单文件算法通过本地打包的 Pyodide 在浏览器 Worker 内执行。

## 快速启动

下载包内含 `dist/`，直接使用 Python 3.11 或 3.12 即可。建议使用支持 WebGL 2、WebAssembly、MediaRecorder 和硬件加速的新版 Chrome 或 Edge。

在解压后的 AeroSwarm 目录打开终端，按系统运行以下命令。

**Windows PowerShell**

```powershell
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m uvicorn backend.main:app --host 127.0.0.1 --port 3000
```

**macOS / Linux**

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python -m uvicorn backend.main:app --host 127.0.0.1 --port 3000
```

打开 <http://127.0.0.1:3000/>。首次安装依赖需要网络，之后应用和 Python WebAssembly 资源均由本地服务提供。不要直接双击 HTML 文件。服务未设置多用户访问控制，建议保持本机监听。

## 调整帧率与查看仿真步频

在右上角「仿真设置 → 渲染与仿真」调整，也可点击底栏的仿真或渲染读数。修改即时生效，保存在本机当前浏览器中，重新加载场景不会改动偏好。

- **帧率限制**默认开启，上限 60 帧/秒。可选 15、30、60、120 四档，或在右侧输入 1 至 240 的整数。关闭开关后，浏览器根据屏幕刷新率、场景变化与设备负载渲染。静止时读数可能为 0。
- **底栏读数**左边为最近一段时间的实测值，右边为目标值或上限。例如「仿真 198 / 200 步/秒」表示实测每秒推进 198 步，当前目标每秒 200 步。「渲染 29 / 30 帧/秒」表示实测每秒绘制 29 帧，当前最多每秒 30 帧。数据约每秒更新一次，暂停或调整设置后需等一个统计周期。
- **仿真步频**按后端完成的物理步数统计。每个仿真秒固定 200 步，单步为 0.005 仿真秒。0.5 倍速目标为 100 步/秒，1 倍为 200 步/秒，2 倍为 400 步/秒。网络延迟、计算性能或算法耗时会影响实际速度。
- **录制**按画布实际更新采集，最高 30 帧/秒。降低渲染帧率会减少录屏中不同画面的数量，传感器采样频率仍跟随仿真时钟。

## 部署在 Linux 服务器

个人使用时可以通过 SSH 端口转发访问，服务器只需开放已有的 SSH 服务。把下载包上传至自己的服务器并解压，进入包含 requirements.txt 的 AeroSwarm 目录，按上面的 Linux 步骤安装并启动。保持服务运行，在自己电脑的另一个终端运行以下命令，把 user 和 server.example.com 换成实际用户名和服务器地址。

```sh
ssh -N -L 3000:127.0.0.1:3000 user@server.example.com
```

保持 SSH 连接，在自己电脑上打开 <http://127.0.0.1:3000/>。如果本地 3000 端口已占用，改用 `-L 3001:127.0.0.1:3000`，然后访问本地 3001 端口。三维渲染和导入的 Python 算法仍在访问者的浏览器内运行。

要在关闭服务器终端后继续运行，可在安装了 systemd 的 Linux 上配置用户服务。以下示例假设项目放在用户主目录下的 AeroSwarm，已创建好 .venv。如果项目路径不同，需同时修改 WorkingDirectory 和 ExecStart。在服务器保存为 `~/.config/systemd/user/aeroswarm.service`。

```ini
[Unit]
Description=AeroSwarm simulation server
After=network.target

[Service]
WorkingDirectory=%h/AeroSwarm
ExecStart=%h/AeroSwarm/.venv/bin/python -m uvicorn backend.main:app --host 127.0.0.1 --port 3000
Restart=on-failure
RestartSec=3

[Install]
WantedBy=default.target
```

用 Ctrl+C 停止之前手动启动的服务，再执行以下命令。

```sh
systemctl --user daemon-reload
systemctl --user enable --now aeroswarm.service
systemctl --user status aeroswarm.service
```

用户服务的生命周期由服务器登录策略决定。若需要开机启动并在注销后继续运行，可由管理员为该账号开启 linger。多人部署时请使用带身份验证的 HTTPS 反向代理，保留站点根路径并支持 `/ws` 的 WebSocket 升级。下载接口会提供项目源码，请限制访问范围。

## 启动检查与排错

- 在浏览器访问 <http://127.0.0.1:3000/api/demo/grid> 应能看到 JSON。打开首页右上角应显示「已连接」，播放后仿真时钟和底栏步频应发生变化。
- 仅首次安装或更新依赖时运行 pip。以后进入项目目录直接运行对应系统的 uvicorn 命令即可。手动启动时关闭终端会停止服务，按 Ctrl+C 可主动退出。
- 若找不到 backend 模块，请确认当前目录里有 backend、dist 和 requirements.txt。若 API 可以访问但首页返回 404，确认 dist/index.html 已存在，再重启后端。
- 若首页提示无法启动 WebGL 2，请打开浏览器硬件加速。页面能打开但一直未连接时，检查代理是否允许 WebSocket。浏览器与服务器时钟无需同步。

## 扩展地图

四张地图的可编辑范围为 **400 × 400 米**，初始位置、障碍物底面中心及航点的 X 和 Y 均可设为 −200 至 +200 米。边线仅标出编辑范围，不影响飞行，也不产生传感器回波。传感器量程和高度限制不变。

在视角菜单选择「全图视角」，或点击右下角的地图定位图标。全图每个大格代表 50 米，近距离网格为 2 米。将指针移到目标区域后滚轮放大，按住鼠标中键拖动平移。点击「重置视角」回到起飞区。升级时已编辑的场景保留原布局，未改动的默认场景自动采用新尺寸。若要重载预设，请先导出自定义场景。

### 视角操作

| 操作 | 效果 |
|---|---|
| W / S | 沿当前视角的地面朝向前进 / 后退 |
| A / D | 向左 / 向右平移 |
| Q / E | 相机绕当前视图中心向左 / 向右旋转，保持高度和距离 |
| 鼠标滚轮 | 以指针位置为中心放大 / 缩小 |
| 鼠标左键 / 中键拖动 | 自由旋转 / 平移 |

按住按键可连续移动，支持组合键，例如 W + D 斜向移动、W + E 边移动边旋转。键盘移动时切换到自由视角，暂停仿真也能操作。键盘只控制相机，不更改无人机状态、障碍物或航点。输入数值、打开弹窗或切到其他窗口时停止键盘移动。

### 尺寸与显示

无人机在机身坐标系内的含桨宽度为 **0.96 m**，相邻电机间距 0.54 m，旋翼直径 0.42 m，顶部 LiDAR 离中心 0.13 m。模型、碰撞检测、邻机测距近似和地图编辑器采用同一份 `backend/dimensions.json`。更改参数后需重建前端并重启后端。标签、选中环和航线仅辅助显示，不计入机体尺寸。

| 新增障碍物 | 默认底面 | 高度 |
|---|---|---|
| 长方体 | 3 × 2 m | 3 m |
| 圆柱体 | 直径 1.2 m | 5 m |
| 岩柱 | 直径 5 m | 6 m |
| 20 英尺集装箱 | 6.06 × 2.44 m | 2.59 m |

预设场景使用不同尺寸的墙、建筑和岩柱。在「地图编辑」中点选障碍物可查看精确尺寸及其与机宽的比例，支持以 0.01 m 为步长调整。

### 三机避障对照实验

1. 打开三维视窗左上角的地图菜单，选择「错列墙避障」并加载。三架无人机以 2.5 m 的高度飞向北侧 18 m 外的唯一航点。两道 4 m 高的横墙交错挡住直线路径。
2. 切到「直飞对照」并按播放。无人机沿橙色虚线直飞，约 1.75 个仿真秒后，领机与第一道墙 OBS-01 碰撞。
3. 切到「编队避障」会重置同一场景，再按播放。青色实线显示领机的规划路径。机群先从右边穿过第一道墙，再从左边穿过第二道墙，约 13.68 个仿真秒后全队抵达。切换模式无需重新导入地图。
4. 在「地图编辑」中移动墙并应用更改，观察路线重新计算。也可在其他场景的「算法管理」中启用「编队避障」，从「显示图层」开关任务航线。

避障算法基于已知静态地图。每段航程按整队相对位置、机体包络和 0.4 m 跟踪余量扩大障碍物，保守地将与飞行高度范围相交的障碍物投影到水平面，再用 A* 搜索可见拐点。转弯时保持起始高度，最后一段飞向目标高度。巡航速度上限为 3 m/s。算法不处理动态障碍和实时传感器重建。找不到通路时会暂停并显示提示，此时可以调整航点或间距。

## 第一次飞行

1. 保留默认峡谷试验场，点击底部播放按钮或按空格键，观察六架无人机沿四个航点进行编队巡航。底部可切换 0.25 至 4 倍速、单步推进 5 ms 或重置。暂停时可自由转动相机。
2. 左键拖动旋转、按住鼠标中键拖动平移、滚轮缩放。点选机体、标签或左侧编号。右侧定位按钮切换跟随视角。图层中可显示航线、轨迹、点云和网格。点云只显示当前选中飞机最近的 LiDAR 输出。
3. 左侧加号新增飞机，右侧铅笔编辑初始位置、偏航角和电量，支持 1 至 24 架。第一架为领机。坐标使用米，X 向东、Y 向北、Z 向上。航向角以北为零顺时针增加，编辑器偏航角以东为零逆时针增加。
4. 在「地图编辑」中选定类型，点击空地放置。选中物体调整底面中心、尺寸，按「应用更改」。可堆叠集装箱。岩柱和圆柱按直径设置。可切换峡谷、空白网格、物流园区及错列墙避障。最多 100 个障碍物。
5. 在「任务航点」中点击地面指定 XY，或点加号，输入飞行高度和精确位置，支持删除、排序、巡航速度和循环设置。位置及速度输入后按回车或移开焦点，再按「应用航线」。最多 60 个航点。编队跟随领机的位移，保持世界坐标系中的初始相对位置。「编队巡航」沿直线飞向目标，「编队避障」自动规划绕行路线。发生碰撞时冻结全场并报告碰撞对象。
6. 在「机载传感器 → 配置」调整频率、方向和开关，可同步整队。单击传感器行查看数据并下载 JSON，RGB、深度和点云有预览。P0 初始启用，P1 与 P2 按需打开。
7. 在「算法管理」下载示例并导入 .py，应用后按播放。可选定点悬停或切回编队巡航。
8. 点击「录制视频」，运行仿真或操作镜头，再点「停止导出」下载 WebM。录制内容为 Three.js 画布，含轨迹和选中环，界面按钮、HTML 标签及侧栏不进入视频。采集上限为 30 fps，实际帧率取决于浏览器性能。请在离开页面前完成导出。

编辑配置会重置仿真。最后一次有效配置自动保存在当前浏览器 localStorage 中，齿轮菜单支持导入和导出 JSON。切换场景前请导出想保留的配置。断线重连和重新加载从初始状态开始。自定义脚本只保留在当前页内存中，导出的场景和重新打开的页面将用定点悬停替代自定义算法。

## 编写单文件 Python 算法

入口为同步函数 `step(state)`，每 0.1 秒仿真时间调用一次。定义在文件顶层的变量在一次运行中保留，重置后重新加载脚本。使用浏览器内 Pyodide 0.28.3 随附的 Python 标准库，无法自动访问后端已安装的库或本机文件。单个文件限 200 KB。运行脚本可接触浏览器 Worker 的能力，请仅加载可信代码。算法加载上限 30 秒，单次调用超时 2.5 秒时自动暂停。

```python
def step(state):
    actions = {}
    for drone in state["drones"]:
        history = drone["samples"].get("imu", [])
        height = drone["sensors"].get("alt", {}).get("distance")
        vertical = 0.35 if height is not None and height < 3.0 else 0.0
        actions[drone["id"]] = {
            "velocity": [0.0, 0.0, vertical],
            "message": f"imu_count={len(history)}",
        }
    return actions
```

- `state` 含 time、dt、drones、vision、waypoints、target、obstacles、cruise 和 loop。time 从 0 开始，以秒为单位。target 是内置导航使用的零基航点索引，自定义巡航需自行维护目标序号。
- 每个 drone 含 id、position、velocity、rpy、battery、sensors、samples。position 和 velocity 使用世界 ENU 坐标，rpy 为滚转、俯仰、偏航，按 ZYX 旋转，单位 rad。位置、姿态和速度为仿真真值。做局部感知实验时可只使用 sensors 或 samples。
- sensors 保留每种启用传感器的最新读数，带 time。samples 为轻量机载传感器自上一条指令以来的全部样本列表，按采样时间排列。t=0 先提供一组初始样本。点云、RGB 和深度仅传最新帧，全局视觉位姿单独见 state["vision"]。
- 返回字典键为无人机编号，velocity 是三维世界速度，单位 m/s，限速 12 m/s。省略的飞机接收零速度。message 可省略，最多 256 字符，通过无线感知模块发送给范围内的其他飞机。
- `examples/patrol.py` 演示按时间更新编队速度与发消息。另可直接在本地 Python 中调用 `backend.engine.Engine` 做无渲染批量实验，见 `tests/test_engine.py`。

## 虚拟传感器参考

传感器以 200 Hz 仿真时钟为基准独立调度。频率可设为整数 1 至 200 Hz。30 Hz 等不能整除 200 的频率使用整步累积，单帧时间量化小于 5 ms。每种传感器都有 time 字段。机体系采用前、左、上。位置和距离单位 m，线速度 m/s。数据为理想化量测，无随机漂移或噪声。

|级别|键|默认 Hz|安装与输出|
|---|---|---:|---|
|P0|tof|20|1 至 6 个机体方向，distance 按方向索引，60 m 内无回波为 null|
|P0|lidar|10|顶部 0.26 m，360°，72 个水平角 × 8 个俯仰角。origin 为世界坐标，points 为相对该原点的世界轴向点云，最大 60 m|
|P0|imu|200|中心，acceleration 机体系比力 m/s²，gyro 机体系角速度 rad/s|
|P0|flow|50|下方，velocity 为投影至机体水平轴的二维相对地速|
|P0|alt|50|下方，distance 为机体中心到正下方首个表面的高度|
|P0|neighbors|10|40 m 内 peers 含邻机 id、机体系相对 position 与 velocity|
|P0|radio|10|100 m 内已启用通信的 peers，含 message 和随距离衰减的 quality，范围 0 至 1|
|P1|rgb|30|1 至 4 个方向，每个 images[方向] 为 24 × 32 × 3 的 RGB 字节阵列|
|P1|depth|30|1 至 4 个方向，images[方向] 为 24 × 32 的射线距离矩阵，未命中为 0|
|P1|uwb|10|80 m 内 peers 含 id 与 distance|
|P1|vision|30|全场共享一套理想外部定位，poses 按编号提供 position 和 rpy|
|P2|gps|5|顶部，position 与 velocity 使用场景统一的 ENU 坐标|
|P2|baro|20|标准大气 pressure 单位 Pa，height 为反算高度|
|P2|mag|20|field 为机体系三轴磁场，单位 µT|

相机水平视场角 90°。方向键为 front、back、left、right、up、down。相机基于射线与简化几何生成，颜色按物体类型与距离计算。机间射线使用椭球近似，传感器不采集装饰性碎石、植被和远山。邻机、通信、外部视觉、定位采用理想可见性。无线模块未建模多径与随机丢包。

## 物理及接口边界

- Python 采用带加速度限制的三维速度跟踪与姿态响应模型，最大加速度 5.5 m/s²。未建模单电机力矩、气动耦合、风场或真实电池失效。电量按时间与速度估计，只用于遥测。
- 机身、四条机臂与四个旋翼共 9 个圆柱包络。先做包围盒粗筛，再针对高度重叠区间连续扫掠，机体姿态决定各包络中心。圆柱轴向按竖直近似，旋转路径在 5 ms 步内按线段近似。箱体按轴对齐长方体，岩柱按规则圆柱体判定。检测无人机之间、无人机与地面和障碍物之间的接触。碰撞保留最后一个有效状态，修改位置或航线后重置。
- 传感器频率指仿真时间。开启多台相机、大集群、点云显示、软件渲染或网络延迟可能降低实际仿真倍率及画面帧率。仅对算法验证场景建模，不能用于推定实机飞行安全。
- WebSocket `/ws` 以 JSON 逐次请求与应答。发送 `{"scene": ...}` 装载场景，`{"steps": 20, "selected": "UAV-01", "inspect": "imu"}` 推进 20 步并在 detail 中读取数据。每次允许 0 至 40 步。应答的 tick 为累计物理步数，physicsHz 为每仿真秒物理步数，controlTicks 为一次自定义控制周期内的步数。自定义模式的 needControl 为真时需在下一次请求带 commands，格式同 step 的返回值。编队避障模式的 plan 是到当前航点的领机路径，blocked 表示无法规划通路。场景模板在 `/api/demo/canyon`、`/api/demo/grid`、`/api/demo/yard` 和 `/api/demo/slalom`。

## 开发与测试

使用 Node.js 22.12+ 和 npm。构建时从 npm 包复制本地 Pyodide 文件。修改代码后在工程目录执行以下命令，激活 Python 虚拟环境后重启 FastAPI。

```sh
npm ci
npm run build
npm test
python -m unittest discover -s tests -v
```

可用 `npm run dev` 进行前端热更新，保持后端在 3000 端口运行。入口与文件分布如下。

|位置|内容|
|---|---|
|backend/model.py|场景、默认地图、校验与传感器配置|
|backend/engine.py|状态积分、内置算法、指令及遥测|
|backend/planner.py|编队包络与可见图 A* 路径规划|
|backend/geometry.py|碰撞扫掠与射线求交|
|backend/sensors.py|多频调度与观测|
|backend/main.py|FastAPI、静态资源与 WS 接口|
|src/performance.ts|限帧调度及每秒渲染帧数、仿真步数统计|
|src/navigation.ts|键盘平移与绕视图中心旋转|
|src/world.ts、src/models.ts|相机、图层、场景与三维模型|
|src/main.tsx、src/ui.tsx、src/editors.tsx|仿真工作台及编辑器|
|src/client.ts、public/algorithm.js|会话驱动与 Python Worker|
