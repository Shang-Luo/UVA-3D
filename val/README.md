# AeroSwarm 算法验证

在仓库根目录启动。建议 Python 3.11 或 3.12。仓库内已提供编译好的验证页和离线浏览器运行时。根目录的 `requirements.txt` 已包含仿真、训练、模型导入和回归测试所需的 Python 依赖。自定义脚本额外使用的第三方库需自行安装。

## 网页导入 .pt 模型

从 [val 分支](https://github.com/Shang-Luo/UVA-3D/archive/refs/heads/val.zip) 解压后的项目根目录启动。需要 PyTorch 2.6 或更高版本，使用 CPU 推理，无需 GPU 或 Node.js。

```bash
python -m pip install -r requirements.txt
python -m val
```

1. 在 [仿真平台](http://127.0.0.1:3012/) 打开「算法管理」，点「导入 .pt」或拖入文件。在模型列表选择权重和程序干预状态，点「应用并重置仿真」，再按播放键。每架无人机以配置的初始航向校准惯导，之后每 0.1 个仿真秒用当前信标与传感器推理。重置仿真会清空循环状态。
2. 点击仿真顶部的「测试模式」。主仿真暂停，测试模式会带入当前 `.pt` 及其干预状态，或带入当前浏览器导入的 `.py`。脚本源码留在浏览器里。也可直接打开[独立验证页](http://127.0.0.1:3012/val/) 导入文件。进入页面或选择场景只预览，按验证按钮才运行。点击「返回仿真」恢复原视窗，原仿真保持暂停。
3. 支持 `train` 与 `train_without_Collision-intervention` 分支的完整检查点，含 `teacher`、`student`、`no_gru`。可用 `best.pt`、`latest.pt`、`final-forest.pt`、`min-loss-forest.pt` 等。需要包含 `kind` 和 `model` 的字典。单独的参数字典、TorchScript 及其他项目的模型不兼容。
4. 列表使用文件名和指纹区分同名模型。检测到 `args.experiment_d=True` 时标记「实验 D」，干预开关由用户控制。要复现 D 的飞行控制条件，在空场、单柱、窄门开启干预，在竹林和来机交汇关闭干预。整批验证共用一个开关，碰撞计分沿用原版。比较模型时请固定种子、时限和干预状态。
5. 每次只导入一个可信模型，最大 32 MiB。浏览器把文件发送给当前仿真服务，后端用 `weights_only=True` 读取并检查参数，只在内存中保留推理模型。相同文件重复导入沿用首次名称，最多保留 32 个不同模型。刷新网页可继续使用，服务重启后需重新导入。回放包含模型名称和指纹，不含权重。服务没有用户权限隔离，建议保留默认的本机监听地址。

## 直接传入算法

下载 [val 分支 ZIP](https://github.com/Shang-Luo/UVA-3D/archive/refs/heads/val.zip)，解压后进入包含 `requirements.txt`、`backend`、`val` 的目录。先用内置示例试跑，随后把命令末尾的 `val/example.py` 换成自己的文件路径。带空格的路径要加引号。

**Windows PowerShell**

```powershell
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m val val/example.py
```

**Linux 或 macOS**

```bash
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python -m val val/example.py
```

打开 [算法验证页](http://127.0.0.1:3012/val/)。选「空场」，点「验证当前场景」。切到「单柱」，用同一初始种子分别开启和关闭「程序干预」，可对比刹停和碰撞。内置示例只跟随信标，不会主动绕行。可先把随机场景回合数设成 1 加快试跑。服务器所在的终端用 Ctrl+C 停止服务。

## 算法来源

以下命令中的 `python` 指上述虚拟环境中的 Python。

- **单个文件**　`python -m val /path/to/my_algorithm.py`。脚本在本机独立 Python 子进程里执行，可以使用已安装的 NumPy 和其他库。可从脚本所在目录导入辅助模块。
- **算法目录**　把可信文件放进 `val/algorithms/` 后运行 `python -m val`。也可以传入其他目录。新增或修改文件后点击左侧刷新按钮，再从下拉列表选择。下划线或点号开头的文件不参与扫描。每个回合都会启动一个全新的脚本进程，模块变量只在本回合内保留。运行期间请勿改动脚本。
- **网页导入 .py**　点击左侧「导入 .py」或把一个 UTF-8 脚本拖到页面上。单文件最多 200 KB，使用浏览器 Worker 中的 Pyodide 和随附的标准库。脚本源码只保存在当前页面内存，验证时通过 WebSocket 交换观测和命令。刷新后重新导入同一文件即可找回该算法的结果。请通过 localhost、127.0.0.1 或 HTTPS 打开。网络往返较多，批量验证推荐使用本机文件或目录方式。
- **训练权重**　可直接使用 `python -m val /path/to/best.pt`。也可把可信的模型放入 `val/algorithms/` 再执行 `python -m val` 以便长期保留。仓库不包含训练权重。

仅运行可信文件。本机脚本拥有启动服务的用户权限，子进程用来隔离不同回合的模块状态和处理超时。服务器没有接收源码并在本机执行的接口。默认仅监听本机，保持默认配置即可。用 `--port 3013` 可换端口，用 `--runs my_runs` 可选择回放目录。

## 编写 step(state)

```python
from math import hypot

def step(state):
    d = state["drones"][0]
    beacon = d["beacon"]
    if not beacon:
        return {}
    x, y, z = beacon["relative"]
    if beacon["kind"] == "land":
        z = 0
    k = min(1.0, 1.8 / max(hypot(x, y, z), 1e-6))
    return {d["id"]: {"velocity": [x * k, y * k, z * k]}}
```

- 使用同步函数。单步最长 2.5 秒，本机初始化最长 30 秒。不要写主循环或 sleep。每个控制周期为 0.1 秒，物理仿真每秒 200 步。
- 输入只有 `state["drones"]`。当前控制单机，每架只包含 `id`、`beacon`、`sensors` 和 `samples`。信标给出 `relative`、`kind` 和 `radius`。例如点云为 `d["sensors"].get("lidar", {}).get("points", [])`。算法不能通过接口读取绝对位置、地图或后续航点。来机交汇时第二架按脚本飞行，控制器只能通过传感器感知它。
- 按无人机编号返回可序列化的字典。速度是东、北、上三轴的目标速度，单位 m/s，可加最多 256 字符的 `message`。空字典表示发送零速度。切换航点、降落和复飞由平台执行。详见 [完整接口](../docs/algorithm-api.md) 和 [示例](example.py)。

## 运行与结果

1. 打开页面和选择场景只生成静态预览，不启动仿真。左侧「全部验证」默认运行空场、单柱、窄门、竹林、来机交汇各 20 局，再运行七个固定预设各 1 局，共 107 局。兼容的检查点会额外复测其单机验证集。每局默认上限 60 仿真秒，设置中可以调整时限、初始种子和随机回合数。
2. 「验证当前场景」只运行所选项。平台预设内的「直线测速」和「自定义地图」单独运行。可以从同一浏览器的 [仿真平台](http://127.0.0.1:3012/) 应用单机地图，也可以直接导入 JSON。验证时关闭循环，起始偏航归零，要求至少一个航点。
3. 「程序干预」在左栏验证按钮上方。收起左栏时，开关移至顶部。它在启动前设置，整批固定，只影响测试模式下发起的验证。开启时，传感器安全层依据障碍物、邻机和感知覆盖情况，选择降速或刹停。关闭后跳过这层，干预步数为零。两种设置都保留碰撞、限高、任务接管与物理加速度限制。普通脚本合速度上限 12 m/s。神经网络保留训练时的动作映射、水平 2 m/s 和垂直 ±1 m/s 约束、常规变化率及近点减速。
4. 左栏实时显示完成数、种子和本局仿真秒数。灰色格待运行，蓝色格正在运行，绿勾表示到达，红叉表示未到达。点击已完成的方格可查看对应地图、速度指令、轨迹和点云。初始定位在回放中点，可拖到任意时刻。空格播放或暂停，左右方向键跳转。两侧栏均可折叠。
5. 「验证报告」展示当前配置下各场景最近一次结果并可导出 CSV。结果按算法内容、干预状态、回合数、时限和种子分开记录。每一批的完整文件保存在 `val/runs/<批次编号>/`，含 `report.json` 和逐局 JSON。报告按已完成的回合计算到达率。中断、脚本报错、关闭页面或刷新会停止后续计算，保留已完成回合。一次只运行一个批次。回放含绝对轨迹，仅供观察和分析。

## 开发与回归测试

```bash
python -m unittest discover -s val/tests -v
```

仅修改验证界面时需 Node.js 22.12 或更高版本。根目录执行以下命令以重新生成 `val/web`。

```bash
npm ci
npx tsc -p val/ui/tsconfig.json
npx vite build val/ui
```

验证服务复用 `training` 中的课程生成器、环境及安全层，并保留原训练入口的默认行为。根路径的「测试模式」与 `/val/` 共用一个验证界面。使用 `python -m val` 或 `uvicorn backend.main:app` 启动均可访问。
