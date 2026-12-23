# 多空间 Token 自回归 Transformer 训练

本分支沿用 D 版的单机净加速度接口、奖励、PPO、风险头和课程。必须显式指定 `--kind attention` 才会新建 Transformer。省略时仍使用 GRU，便于对照。运行目录为仓库根目录。建议 Python 3.12，先安装与设备匹配的 PyTorch，再安装其余依赖。

```bash
python -m pip install -r training/requirements.txt
python -m unittest discover -s training/tests
python -m training.train --kind attention --window 8 --width 128 --heads 4 --layers 3 --stage straight --envs 4 --workers 0 --rollout 32 --steps 512 --batch-size 16 --epochs 2 --max-steps 48 --eval-episodes 2 --lr 0.0001 --out training/runs/attention-smoke
```

上面的短跑用于检查采样、优化和保存。正式训练请使用新目录，保留默认 600 步回合上限。以下是 GPU 课程训练起点，资源占用和收敛情况需要实测。

```bash
python -m training.train --kind attention --curriculum --device cuda --window 32 --width 256 --layers 6 --heads 8 --envs 16 --workers 4 --rollout 128 --batch-size 8 --epochs 4 --lr 0.00005 --steps 5000000 --stage-budget 500000 --out training/runs/attention
python -m training.evaluate --policy attention=training/runs/attention/latest.pt --stage straight --episodes 20 --out training/runs/attention-eval
```

续训时保留训练参数，增加 `--resume training/runs/attention/latest.pt` 并指定新的累计步数。模型结构由检查点的 `attention_config` 恢复。不要用 GRU 的 `--init` 初始化 Transformer，该选项会加载原有架构。训练端和离线评估端支持新检查点，旧网页加载器及 GRU 蒸馏流程尚未适配。

## 观测和训练窗口

- 每帧最多 594 个 FLU 点。按方位角八等分和上下半空间分成 16 区。共享逐点 MLP 后拼接各区最大池化、平均池化、最近和平均距离、回波比例与有效标记。空扇区保留方向嵌入。
- 其余四个 Token 为自身与邻机状态、当前目标、上一拍实际加速度、决策查询。决策间隔由观测时刻差得到，首帧为零。帧内双向、帧间因果，RoPE 时间单位为 0.1 秒。
- `--window` 包含当前帧。默认 32 帧共 640 个 Token，6 层 8 头，宽度 256，共 5,053,128 个参数。动作使用原始高斯样本计算概率，投影到 5.5 m/s² 以内后执行。评估使用高斯均值。
- 每个环境独立保存最近 K−1 帧原始观测。PPO 用滑窗视图提取前缀，重新编码并只优化最后一个有效决策。新回合的 reset 隔离左侧填充和旧回合，普通航点切换保留历史。截断在旧回合末观测上估值。
- `--batch-size` 指每个小批次的决策窗口数，`--seq-len` 仅影响原有循环模型。当前实现重算窗口，显存不足先降低 batch-size，吞吐不足再试 8 帧配置。对比实验请记录每秒环境步数和相同种子的成功率、碰撞率及超时率。

---

# 单机加速度训练

原分支 `train_without_Collision-intervention` 使用 **PointNet + GRU + 循环 PPO**。训练、评估、轨迹采集和学生蒸馏使用同一套三轴加速度接口。自主飞行从第一步起关闭程序干预。训练不启动网页，不监听端口，不需要 Node.js。

## 在 GPU 服务器上运行

以下命令适用于带 Conda 的 Linux 服务器。以 AutoDL 为例，项目、日志和模型放在数据盘。建议为训练单独建 Python 3.11 环境，原来的 Python 3.8、PyTorch 1.11 无法运行此版本。

```bash
cd /root/autodl-tmp
git clone --depth 1 --single-branch --branch train_selfattention https://github.com/Shang-Luo/UVA-3D.git uva-accel
cd uva-accel
git rev-parse --short HEAD
nvidia-smi
conda create -n uva-accel python=3.11 pip -y
conda activate uva-accel
python -m pip install --upgrade pip
```

先根据显卡和驱动安装对应的 [PyTorch CUDA 轮子](https://pytorch.org/get-started/previous-versions/)。下面以支持 CUDA 11.8 的驱动和显卡为例。预装 Toolkit 11.3 不能单独说明驱动支持哪个版本。已有兼容的 GPU 版 PyTorch 2.6 或更新版本时，可跳过第一行。

```bash
python -m pip install torch==2.6.0 --index-url https://download.pytorch.org/whl/cu118
python -m pip install -r training/requirements.txt
python -c "import torch; print(torch.__version__, torch.version.cuda); assert torch.cuda.is_available(), 'CUDA unavailable'; print(torch.cuda.get_device_name(0)); print(torch.ones(4, device='cuda').sum().item())"
```

上述检查失败时先核对驱动、GPU 架构和 PyTorch 版本。训练本身只需 `training/requirements.txt`。所有后续命令均从仓库根目录运行。

### 先试跑，再正式启动

```bash
bash training/run_server.sh smoke
```

试跑按顺序为每张图采集 32 个真实决策步，每张做一次 PPO 更新和一次短评估。下一张读取上一张的加速度权重。程序逐张检查 loss 有限、已更新参数、干预计数为零和检查点可加载。文件单独放在 `training/runs/smoke-时间戳/`。这是全流程检查，短回合不会用来判定课程是否通过。

```bash
mkdir -p training/runs
nohup bash training/run_server.sh train >training/runs/console.log 2>&1 &
echo $!
tail -f training/runs/console.log
```

脚本使用 CUDA、16 个环境、8 个仿真进程，适合作为 12 vCPU、32 GB 显存服务器的起始配置。`Ctrl+C` 退出 `tail` 后训练仍会继续。脚本允许在最后覆盖参数，例如 `bash training/run_server.sh train --envs 8 --workers 4 --batch-size 8`。显存不足先降 `--batch-size` 或 `--seq-len`，后者必须整除 `--rollout`。纯 CPU 试跑可用 `DEVICE=cpu bash training/run_server.sh smoke`。

启动脚本的正式训练等价于以下命令，两种方式任选一种即可。

```bash
python -m training.train --headless --curriculum --device cuda \
  --envs 16 --workers 8 --threads 1 --rollout 128 --seq-len 32 \
  --batch-size 16 --epochs 3 --steps 10240000 --stage-budget 1024000 \
  --eval-every 40960 --eval-episodes 20 --max-steps 600 \
  --out training/runs/accel
```

- 每次更新收集 `16 × 128 = 2048` 个决策步。`--steps` 是整个课程的累计上限，按整次采集向上取整。`--max-steps 600` 是每回合 60 秒仿真时间。
- 每 40,960 步在当前阶段固定种子上评估 20 局。**连续两次成功率至少 90% 且碰撞率至多 5%** 后升到下一张图，延续模型和优化器。完整课程通过后提前结束。
- 单阶段累计达到 1,024,000 步仍未达标时，保存并停止，日志显示 `needs review`。可根据回放调整训练预算后续训。阶段上限和总上限都不保证收敛。
- 估时可用剩余步数除以近期 `steps_per_s` 均值，再加上固定验证与保存耗时。验证时间见 `validation.jsonl` 的 `seconds`。不同地图的障碍数、碰撞频率和 CPU 并行能力都会影响速度。

### 续训和单图训练

断线后先确认原进程是否还在运行，避免两个训练进程写入同一目录。重新进入项目并激活环境。中断后用 `latest.pt` 恢复，保持相同参数。因阶段预算停止时可增加预算，例如 `bash training/run_server.sh resume --stage-budget 2048000 --steps 12288000`。

```bash
cd /root/autodl-tmp/uva-accel
conda activate uva-accel
nohup bash training/run_server.sh resume >>training/runs/console.log 2>&1 &
```

`RUN_DIR` 可指定另一套日志及权重目录，启动和恢复时需一致。`--resume` 恢复网络、优化器、Torch 随机状态、当前阶段及计数。仿真器与 GRU 从新回合开始。`--steps` 必须高于已存步数。改变验证集或传感器故障参数会重置连续达标计数。新实验使用空目录。

只训练一张图时直接指定 `--stage` 并省略 `--curriculum`。`--init` 只载入兼容的加速度权重，重置训练进度。例如用绕墙阶段的权重继续单练高低避障。

```bash
python -m training.train --device cuda --stage over_under --headless \
  --init training/runs/accel/best-wall.pt --steps 300000 \
  --envs 16 --workers 8 --out training/runs/over-under
```

## 十阶段地图

[题图生成器](problems.py) 同步自 [main 上的题库](https://github.com/Shang-Luo/UVA-3D/blob/c1c7812/val/problems.py)。同一个场景 ID 和种子生成相同的出生点、障碍物、航点及限高。每局只有一架无人机。四周封闭，题目中的限高对自主飞行生效。

| 阶段 | 场景 ID | 任务 | 限高 |
| --- | --- | --- | --- |
| 1 | `straight` | 直线飞行，改变距离和起始高度 | 5 m |
| 2 | `wall` | 绕墙飞行，避开高于限高的墙 | 5 m |
| 3 | `over_under` | 高低避障，先上跨再下穿 | 5 m |
| 4 | `gate_one` | 窄门飞行，门洞偏离直线 | 5 m |
| 5 | `gate_pair` | 串联双窄门飞行 | 5 m |
| 6 | `gate_offset` | 错位三窄门飞行，左右及高度交替 | 5 m |
| 7 | `bamboo` | 竹林穿越，五排错位开口 | 5 m |
| 8 | `container_portal` | 集装箱穿越洞口，穿过中层长洞 | 6.5 m |
| 9 | `gate_forest` | 窄门 + 竹林 + 窄门 | 5 m |
| 10 | `mission` | 多任务协同，单机穿门、降落、复飞、高低避障、穿门、最终降落 | 5 m |

## 输入、输出与程序干预

- 只使用当前信标的相对位置、类型、半径，以及机载传感器和上一条动作。策略没有地图、绝对位置、未来航点或场景编号。PointNet 对每帧最多 594 个四维点做共享 MLP 和掩码最大池化。融合 40 维机体特征、8 维信标和邻机特征后送入 128 维 GRU。单机课程中邻机掩码为空。
- 策略每秒 10 次，物理仿真每秒 200 步。`Policy.forward(obs)["acceleration"]` 的形状是 `[批量, 时间, 3]`，按机体前、左、上排列，单位 m/s²。它表示扣除重力后的净加速度，零动作会保持速度。训练对原始高斯分布采样，评测取均值。两者都只做一次 `a = 5.5 u / sqrt(1 + ||u||²)`，总模长受物理上限 5.5 m/s² 约束。`mu` 和 `log_std` 是分布参数。
- `Env.step` 接收 `[1, 3]` 的物理加速度。基于 IMU 估计姿态转到东、北、上坐标后，指令保持 20 个物理步。自主飞行没有速度跟踪、速度封顶、变化率限制、避障接管、近点减速、失锁刹车或限高保护。越过限高、触地或碰撞都会终止并扣 100 分。旧 `safety.py` 只保留作独立回归测试。无需 `--experiment-d` 开关。
- 平台负责航点切换、降落和复飞。进入降落半径后由任务状态机执行起降，自动阶段的动作掩码为 `valid=false`，不参与策略损失。接管时可能仍有惯性。碰撞检测在起降期间继续运行。程序逐个核对实际执行的自主飞行物理步，若加速度被改变，记录 `acceleration_changed`。
- 奖励包含靠近当前信标的进度、过点奖励、时间成本、近障和动作突变成本。奖励不改写动作。PPO 计算优势和价值目标前将奖励除以 100，日志保留原始回报。独立风险头预测一秒内的碰撞风险，只用于学习。可选 `--delay 1 --drop 0.02 --blackout 0.005` 分别模拟一帧低频数据延迟、丢包和信标失锁，默认均为零。
- 权重标识为 `acceleration_flu_mps2_v1`。旧速度版 `.pt` 不能用于本分支续训、蒸馏或评测。旧版网页的速度接口也不能直接执行这些新权重，请使用本分支的评测程序。

## 日志和模型

| `training/runs/accel/` 下的文件 | 用途 |
| --- | --- |
| `config.json`、`train.log` | 超参数、动作类型、控制台训练日志 |
| `metrics.csv`、`metrics.jsonl` | 每次更新的 loss、策略损失、价值误差、风险损失、KL、梯度、吞吐率、平均加速度和干预次数 |
| `episodes.jsonl` | 回合种子、奖励、碰撞类型、任务结果 |
| `validation.jsonl` | 每次验证的成功率、碰撞率、超时率、干预次数和耗时 |
| `latest.pt` | 断点续训，升阶时已指向下一阶段 |
| `best.pt`、`best-阶段名.pt` | 最近一次刷新阶段最佳成绩的权重、各阶段自己的最佳权重 |
| `min-loss-阶段名.pt` | 该阶段最低训练损失对应的检查点 |
| `final-阶段名.pt` | 阶段结束的检查点，`stage_end` 标记 `passed`、`budget` 或 `steps` |
| `intermediate/` | 默认保留最多 20 个中间检查点，可设 `--keep-intermediate 0` 关闭 |

PPO 的损失为 `policy + 0.5 × value − 0.005 × entropy + 0.1 × risk`，在线蒸馏时另加蒸馏项。用独立验证集成功率和碰撞率判断飞行效果。每行 `interventions` 应为 0。`--render` 可在训练期间为第一个环境保存离线 `replay.html`，默认不开启。

## 评测与回放

```bash
python -m training.evaluate --device cuda --policy model=training/runs/accel/best.pt \
  --episodes 20 --seed 9000000 --trace --out training/runs/eval
python -m training.replay training/runs/eval/traces/gate_offset_model_0.json \
  --out training/runs/eval/gate-offset.html
```

默认评测全部十张图。可重复传入 `--stage wall --stage gate_one` 选择子集。`--trace` 保留每个场景第一局的轨迹，可用浏览器离线查看生成的 HTML。`summary.json` 保存分项统计，`episodes.jsonl` 保存逐局结果。追加 `--policy direct=direct` 可与独立的信标直飞基线作配对比较。`--benchmark` 测量单次推理的中位数、P95 和内存占用。

## 可选的学生蒸馏

```bash
python -m training.distill collect --teacher training/runs/accel/best.pt --episodes 1000 --workers 4 --data training/runs/data
python -m training.distill fit --data training/runs/data --device cuda --out training/runs/student
python -m training.distill loop --data training/runs/data --teacher training/runs/accel/best.pt --student training/runs/student/best.pt --rounds 3 --episodes 100 --workers 4 --out training/runs/loop
```

使用新采集的版本 2 数据。`action` 按前、左、上记录，`previous`、`command`、`executed` 按东、北、上记录，单位均为 m/s²。闭环蒸馏由学生执行，教师只提供训练标签。可用 `--kind no_gru` 进行去除时序记忆的消融实验。

## 本地回归测试

```bash
python -m unittest discover -s training/tests -v
```
