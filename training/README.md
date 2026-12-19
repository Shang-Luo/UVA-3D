# 无人机信标导航训练

## D 分支实验

使用 `--experiment-d` 从竹林（`forest`）开始关闭仿真中的近障降速、邻机避让、感知覆盖制动和紧急刹车。空场、单柱、窄门仍按原规则运行。省略此参数时所有阶段沿用原规则。

在竹林、脚本来机、双机、四机和八机中，仿真执行经过坐标变换和速度、加速度限制的指令。物理碰撞检测保持开启。发生碰撞时整回合立即结束，沿用团队奖励，每架受控飞机在碰撞步得到 **−100**，该步不叠加其他奖惩。非碰撞步仍计算净空、航点进度和速度变化等项。仅用于仿真对照实验。

从 A、B、C 同阶段可加载的检查点中，按 `metrics.jsonl` 的 `steps` 对齐，选择有实际优化更新且总 loss 最低的权重。将它复制到新实验目录的 `start.pt`。以下续训命令使用 C 组的采样和优化参数。

```bash
python -m training.train --experiment-d --curriculum --device cuda --headless --resume training/runs/D/start.pt --out training/runs/D --steps 8000000 --stage-budget 8000000 --seed 91 --envs 32 --workers 4 --rollout 128 --batch-size 32 --epochs 2 --lr 0.000027 --eval-every 40960 --keep-intermediate 20 --progress on
```

续训时将 `start.pt` 换成 `latest.pt` 并保留 `--experiment-d`。切换实验模式后，旧的连续达标次数、最佳验证分和最低 loss 记录会清零。训练内的固定验证和采样使用同一套规则，晋级仍要求连续两轮成功率至少 90%、碰撞率至多 5%。每阶段的 `min-loss-阶段名.pt` 单独保存最低训练 loss 对应的检查点，排除因 KL 提前停止而未更新的批次。奖励尺度变化会改变价值损失，比较策略请使用同一规则下的成功率、碰撞率和超时率。

以下命令让起始权重和新权重在相同地图上都使用 D 的规则。省略 `--experiment-d` 并更换输出目录可得到原控制器启用时的对照结果。

```bash
python -m training.evaluate --experiment-d --stage forest --policy source=training/runs/D/start.pt --policy D=training/runs/D/latest.pt --seed 9000000 --episodes 20 --out training/runs/D/comparison
```

从仓库根目录运行。所有新程序、依赖清单和测试都在 `training/`，直接调用已有 `backend.engine.Engine` 的物理、传感器、碰撞和任务逻辑。无需启动 FastAPI、WebSocket、浏览器或 Three.js。运行产物默认在 `training/runs/`，已被 Git 忽略。

## 首次运行

推荐 Python 3.12，建议新建虚拟环境。以下为从 GitHub 新下载的命令，已有仓库可用 `git fetch origin` 和 `git switch train` 切换。

```bash
git clone -b train --single-branch https://github.com/Shang-Luo/UVA-3D.git
cd UVA-3D
python -m venv training/.venv
```

Linux 或 macOS 执行 `source training/.venv/bin/activate`。Windows PowerShell 执行 `.\training\.venv\Scripts\Activate.ps1`。若 PowerShell 禁止激活，可将下面每条命令的 `python` 换为 `.\training\.venv\Scripts\python.exe`。

```bash
python -m pip install -r training/requirements.txt
python -m unittest discover -s training/tests -v
```

Linux 或 Windows 只用 CPU 时，可在安装上述依赖**之前**执行 `python -m pip install torch==2.9.1 --index-url https://download.pytorch.org/whl/cpu`，减少下载量。NVIDIA 用户可先按 [PyTorch 安装指南](https://pytorch.org/get-started/locally/) 选择适配本机驱动的 CUDA 版本。`--device auto` 在 CUDA 可用时选 CUDA，其他情况使用 CPU。可显式传入 `--device cpu` 或 `--device cuda`。物理仿真一直在 CPU 上运行。

### 先检查训练和保存

```bash
python -m training.train --headless --envs 4 --workers 2 --rollout 64 --steps 512 --max-steps 64 --eval-episodes 1 --out training/runs/smoke
```

这里主动缩短了回合。检查 `loss` 是否有限、目录中是否出现 `latest.pt` 和 `validation.jsonl`。要看轨迹，可将 `--headless` 改成 `--render`，再换一个输出目录。首个环境每次完成回合后，在本次更新结束时写入最近一条完整轨迹的 `replay.html`。本地浏览器直接打开，可播放、暂停和拖动时间轴。它提供俯视和侧视离线回放。默认无渲染模式连轨迹也不记录。

### 单机教师，先跑 10 万步

```bash
python -m training.train --stage empty --headless --envs 32 --workers 4 --steps 100000 --seed 17 --out training/runs/teacher
```

`--envs` 是独立场景数，`--workers` 是并行仿真进程数。每个进程顺序处理分配的场景，主进程把所有无人机合批推理并更新一份共享模型。`--workers 0` 走主进程串行路径，适合调试。每架无人机各有输入缓存和 GRU 记忆。建议先让进程数接近 CPU 可用核心数，保留 `--threads 1`。在内存有限的机器上先把 `--envs` 降到 4 或 8，显存不足时再减小 `--batch-size`。

| 选项 | 默认值 | 含义 |
|---|---:|---|
| `--rollout` | 256 | 每次更新每个环境的决策步数 |
| `--seq-len` | 32 | 保持时序的反向传播段长，须整除 rollout |
| `--batch-size` | 16 | 一次优化的序列数 |
| `--epochs` | 4 | 每次采样后最多优化轮数，近似 KL 大于 0.02 提前停止 |
| `--lr` | 0.0003 | Adam 起始学习率，按累计步数线性降到起始值的 10% |
| `--max-steps` | 600 | 每回合最多 60 仿真秒 |
| `--eval-every` | 50000 | 跨过该步数间隔及训练结束时验证 |
| `--eval-episodes` | 20 | 每次固定验证的回合数，单阶段测速可设为 0 跳过验证 |
| `--save-every` | 0 | 额外按更新次数保留编号检查点，默认关闭 |
| `--keep-intermediate` | 20 | 整次训练保留的中间检查点上限，设为 0 关闭 |
| `--progress` | auto | 终端自动显示 tqdm，重定向时自动隐藏。可用 on 强制显示或 off 关闭 |

`--steps` 是累计环境步数，按完整批次向上取整。32 × 256 每批 8,192 步，10 万步会跑 13 批共 106,496 步。8 机时一次环境步同时产生 8 条飞机样本。第一批完成后才会打印第一行 loss。参数详情用 `python -m training.train --help` 查看。

### 时间怎么估算

实测机器为 Intel Xeon Platinum 8573C，4 核 CPU 配额、16 GiB 内存、Linux、Python 3.12.14、PyTorch 2.9.1+cpu，训练器使用 1 个计算线程。以下是短测外推，未做完整课程收敛实验，CUDA 路径未实测。

```bash
python -m training.train --device cpu --stage empty --headless --envs 32 --workers 4 --steps 16384 --eval-episodes 2 --out training/runs/timing
```

两批共 16,384 步。仿真采样 43.21 秒，网络优化 43.79 秒，平均约 188 环境步/秒。单批分别为 214 和 168 步/秒，第一批触发 KL 提前停止。两回合验证耗时 7.48 秒，含启动的总墙钟时间约 99 秒。两回合均超时，训练曲线尚不足以判断导航质量。

| 空场单机预算 | 实际步数 | 按本次吞吐估计，含默认固定验证 |
|---|---:|---:|
| 10 万步 | 106,496 | 约 11–14 分钟 |
| 50 万步 | 507,904 | 约 50–65 分钟 |

估计假设每 5 万步评测 20 回合，每回合最多 600 步，按本次超时回合计。完成更快会缩短验证时间。可用 `实际步数 ÷ steps_per_s + 各轮验证秒数之和` 在本机换算。若只测吞吐量，可传 `--eval-episodes 0`，限单阶段。

另外以 8 个环境、4 个进程、每环境 64 步各跑一批，窄门、双机、八机分别约 132、74、24 环境步/秒，未含启动和评测。按这一短测，八机 10 万环境步单训练约 70 分钟。高密度障碍、每批实际优化次数和多机交汇会改变耗时。整套课程还取决于达标轮数。蒸馏的采集日志包含 `env_steps_per_second`，拟合日志按轮输出 `seconds`，可以用本机平均回合长度和吞吐另行估算。

### 续训与课程升级

如果扩大全程预算后策略表现回落，可从对应阶段的 `best-阶段名.pt` 开一个新目录续训，尝试较小的 `--lr 0.00007 --batch-size 64 --epochs 1`。续训以本次指定的 `--lr`、总预算和已完成步数重算学习率，实际值见 `metrics.csv` 的 `lr` 列。新目录不会自动复制旧实验的最佳文件，请保留原目录。

```bash
python -m training.train --headless --envs 32 --workers 4 --resume training/runs/teacher/latest.pt --steps 500000 --out training/runs/teacher
python -m training.train --headless --curriculum --envs 32 --workers 4 --steps 4000000 --stage-budget 500000 --out training/runs/course
```

这是两次独立实验。第一行将已有实验的**总预算**改为 50 万步。第二行从头训练完整课程。也可在第二行加 `--init training/runs/teacher/best.pt` 做权重初始化。新实验使用空目录，续训时重复提供原参数，包括 `--curriculum`、故障参数、`--seed` 和对应的 `--teacher`。`--resume` 恢复模型、优化器、Torch 随机状态、更新计数和当前阶段，环境与 GRU 从新回合开始，无法逐帧复现中断前的仿真。更换评测条件会清空连续达标次数和最佳分数。

课程依次经过空场 `empty`、单柱 `pillar`、窄门 `gate`、竹林 `forest`、脚本来机 `scripted`，最后是 `swarm2`、`swarm4`、`swarm8` 共享策略交汇。也可指定 `--stage gate` 等单独训练。多机以所有受控飞机都完成任务作为场景成功条件。一架飞机到达最终航点后停止向它传播之后的奖励。任何碰撞都终止场景。

`--curriculum` 要求固定验证集连续两次成功率 ≥ 90% 且碰撞率 ≤ 5%。达到阶段预算仍未通过时，程序会保存检查点并停止，便于检查失败原因。复查后可调大 `--stage-budget` 与总预算并续训。`--delay 1 --drop 0.02 --blackout 0.005` 可用于单独的故障实验，依次表示延迟 100 ms、低频感知包丢失概率和显式信标失锁概率。默认均为 0，参数在当前启动的所有阶段生效。

## 看日志与模型

训练进度条按环境步数计数，显示当前阶段、更新次数、loss 和阶段累计步数。总量为按完整批次取整的训练预算，提前达标时不必跑到 100%。验证时会单独显示回合进度。进度条写入标准错误流，`train.log`、CSV 和 JSONL 保持纯文本。

| 输出文件 | 内容 |
|---|---|
| `config.json`、`train.log` | 当前启动的参数、控制台文本和验证结果 |
| `metrics.csv`、`metrics.jsonl` | 每次更新的总 loss、策略和价值损失、熵、风险损失、KL、梯度范数、奖励和每秒环境步数 |
| `episodes.jsonl` | 完成回合的场景、种子、回报、通过次数、低速指令步数、干预、紧急制动及终止原因 |
| `validation.jsonl` | 每次固定验证的成功率、碰撞分类、中断率、超时率、干预、风险预测和耗时 |
| `latest.pt` | 每次 PPO 更新后的检查点，原子替换 |
| `best.pt`、`best-阶段名.pt` | 最近经过验证的阶段最佳模型和各阶段独立的最佳模型。依成功率高、碰撞率低、平均回报高依次选优。关闭验证时不生成 |
| `final-阶段名.pt` | 阶段结束时的实际模型，在切换前保存。字段 `stage_end` 为 `passed`（连续达标）、`budget`（阶段预算用完）或 `steps`（总步数用完） |
| `intermediate/step-*.pt` | 按累计步数命名，跨阶段保留最多 20 个可续训的中间模型。阶段结束的更新另存为 final，不计入此上限 |

例如空场验证最高分出现在第 5 万步，连续达标后在第 10 万步升级，则 `best-empty.pt` 保留第 5 万步的权重，`final-empty.pt` 保留第 10 万步的权重和空场状态，`latest.pt` 将从单柱阶段继续。**正常断点续训请使用 latest.pt**。阶段未达标时也会保存 final，需结合 `stage_end` 和 `validation.jsonl` 判断结果。

中间模型从第一次非收尾更新开始保存。超出上限时，优先淘汰与左右相邻检查点间隔之和最小的内部检查点，尽量覆盖整个训练过程。续训时沿用同目录下的记录。可用的更新不足 20 次时只保存实际产生的模型。`--save-every` 的手动编号检查点独立保留，不参与淘汰。

PPO 的 `loss = policy + 0.5 × value − 0.005 × entropy + 0.1 × risk`，在线微调时再加 `distill_weight × distill`。该值可能为负，KL 提前停止时 `kl_stop=True`，日志中的 KL 是实际执行梯度更新的小批次均值。重点结合独立验证集上的成功率与碰撞率判断效果。`best.pt` 只表示本次实验内的最佳记录，仍需检查是否达到门槛。Linux 可用 `tail -f training/runs/teacher/train.log`，PowerShell 可用 `Get-Content training/runs/teacher/train.log -Wait`。

## 输入、动作和权限边界

- 每次决策跨 20 个 200 Hz 物理步，控制频率 10 Hz。重置时水平、偏航为零。`adapter.py` 按采样时间和送达时间筛选数据，用 IMU 角速度积分估计姿态，将东、北、上坐标的雷达相对点和当前信标转换到前、左、上的机体系。长时间缺失 IMU 数据会造成漂移。
- 教师和学生都只接收本帧点云 `594×4`、邻机 `16×8`、两组布尔掩码、自身状态 `34` 维和当前信标 `8` 维。无线消息只缓存。完整场景、真值位置、全航线、碰撞事件和奖励均不作为网络输入。训练与评测中的场景、轨迹只用于仿真、判定和回放。
- `model.py` 包含 PointNet 集合编码、四路融合、GRU 和动作、价值、风险头。教师 221,192 个参数，学生 56,584 个。训练采样未压缩的三维高斯动作并记录对应 log 概率，评测采用均值。经 tanh 和水平圆盘投影后，`safety.py` 按水平 2 m/s、竖直 1 m/s 限速，变换为仿真接口需要的东、北、上速度，再处理加速度、近点减速、扫掠制动和邻机外推。
- 安全层使用去重前回波、ToF、下视测距和所有有效邻机。实测本仿真零指令制动的水平 2 m/s 和垂直 1 m/s 滑行距离分别约 0.53 m、0.25 m。包络半径额外加 0.10 m，基础延迟取 0.15 s。遮挡、盲区、邻机改变速度或姿态漂移均可能造成碰撞。
- `env.py` 仅为同一有效航点计算进度，以平台事件判定通过、自动降落和再起飞。失锁时减速，两次连续有效接收后恢复，失锁超过 3 s 或超时均用重置前观测估值。`losses.py` 实现 GAE、风险窗口和蒸馏目标。`ppo.py` 保留段首记忆，跨回合清零，航点切换保留记忆。Adam 学习率由 0.0003 线性降至 0.00003，梯度范数裁剪 0.5。
- `.pt` 是 PyTorch 训练检查点。可用 `training.runtime.policy_load` 在本地推理和评测。网页自定义算法上传入口接受 Python 源文件，无法直接上传这些权重。此分支保留原网页和后端接口。

## 教师到学生

先检查 `course` 的验证日志，选定通过目标阶段的教师。以下命令假设使用同一份冻结的 `training/runs/course/best.pt`，在整个蒸馏期间保持文件不变。采集会校验文件标识，并将全回合切分为训练集和验证集。请为轨迹文件预留磁盘空间。

```bash
python -m training.distill collect --teacher training/runs/course/best.pt --stage empty pillar gate forest scripted swarm2 --episodes 1000 --blackout 0.005 --workers 4 --data training/runs/data
python -m training.distill fit --data training/runs/data --out training/runs/student --epochs 10 --batch-size 16 --seq-len 32
python -m training.distill loop --data training/runs/data --teacher training/runs/course/best.pt --student training/runs/student/best.pt --stage gate scripted swarm2 --rounds 3 --episodes 100 --workers 4 --out training/runs/loop
```

`manifest.json` 汇总每个回合。NPZ 按无人机与时间保存输入、掩码、上步速度、教师分布与特征、指令、实际执行速度、干预原因、切换与结束标记。检查采集日志中的 `Incomplete offline coverage`，若缺少成功、失败、紧急制动或失锁，应调整采集条件再训练。学生从每条轨迹开头重算自己的 GRU，段间截断梯度。闭环执行学生动作，由教师沿同一历史重标注，每批新旧样本各占 50% 损失权重。

默认多目标蒸馏包括高斯 KL、归一化速度 Smooth L1、点云和时序特征余弦损失。教师风险 BCE 未优于先验或验证缺少正负类时，风险蒸馏自动关闭。价值蒸馏默认关闭，可传 `--value-weight`。`fit` 和 `loop` 的 `best.pt` 按保留回合上的蒸馏损失选取。可选在线微调先拟合学生价值头，随后仅在学生新采样上做 PPO，蒸馏系数从 0.2 降到 0。

```bash
python -m training.train --init training/runs/loop/best.pt --teacher training/runs/course/best.pt --stage gate --headless --envs 32 --workers 4 --steps 100000 --out training/runs/fine
```

## 配对评测和回放

```bash
python -m training.evaluate --stage gate --stage scripted --episodes 200 --seed 9000000 --policy teacher=training/runs/course/best.pt --policy student=training/runs/loop/best.pt --policy direct=direct --benchmark --trace --out training/runs/eval
python -m training.replay training/runs/eval/traces/gate_teacher_0.json --out training/runs/eval/gate.html
```

首个策略是参照。`direct=direct` 使用信标直飞加相同近障检查。要增加消融实验，在教师训练时使用 `--kind no_gru`，或在学生离线训练时使用 `--policy-only`，为每次实验选新目录。建议每种模型分别用 3 个训练种子，对同一标签重复传 `--policy teacher=路径` 等参数，测试地图种子与训练、验证分开。

`summary.json` 给出分组指标和按地图配对重采样的 95% 置信区间，`episodes.jsonl` 保留逐回合结果。成功率差允许下限为 −2 个百分点，碰撞率差允许上限为 +1 个百分点。教师本身未达标或证据不足会分别标记。`--benchmark` 默认预热 100 次、计时 1,000 次，检查批量 1 的参数量、峰值内存、端到端 P50/P95 以及推理耗时比。目标是 P95 小于 50 ms 且学生推理不超过教师的 70%，需在目标机器上实测。
