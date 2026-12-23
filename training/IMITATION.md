# 用内置单机信标导航器做行为克隆

分支 `train_Imitation-Learning` 基于 `train_without_Collision-intervention`。本流程从内置的 [Navigator](../backend/beacon.py) 采集闭环示范，用动作回归训练现有的 PointNet + GRU 策略。无需事先训练神经网络专家。推理时不调用规划器，也不增加航点、墙体类别或感知分区。

## 1. 生成专家数据

在仓库根目录使用 Python 3.11 或 3.12。安装支持本机的 PyTorch 后执行以下命令。数据和输出目录要使用新路径，避免混入旧轨迹。

```bash
python -m pip install -r training/requirements.txt
python -m training.imitation collect \
  --stage straight --stage wall --episodes 128 --seed 17 \
  --workers 4 --max-steps 600 --data training/runs/nav-demo
```

- `--episodes` 是每个场景尝试的局数。上例共尝试 256 局。省略 `--stage` 时只跑 wall。CPU 试跑可以使用每类 4 局和 1 个进程。
- 采集用原始题库、同步传感器和 10 Hz 控制。可重复传入各关名称。优先混合 straight 和 wall，避免只练绕墙。多门和组合关卡中专家有时无路可走，建议先按关卡小规模试采。
- 查看 `manifest.json` 中的种子、状态、步数与划分。每个成功回合保存一个压缩 NPZ。碰撞、阻塞、超时均不生成训练样本。每关按种子顺序保留最前约 20% 的成功回合作验证，至少一局。某关少于两局成功时会保留诊断清单并报错。此时请检查失败原因，换新目录增加尝试或单独采集可通关的关卡。
- 只保留成功样本会偏向专家容易通过的局面。请在未经成功筛选的新地图上验证，不要从训练集的采集成功率推算策略成功率。

## 2. 行为克隆

```bash
python -m training.imitation fit \
  --data training/runs/nav-demo --out training/runs/nav-bc \
  --epochs 30 --batch-size 8 --seq-len 32 --lr 0.0003 --device cuda
```

仅有 CPU 时将 `--device cuda` 改成 `--device cpu`。可用 `--init path/to/model.pt` 从原有加速度策略初始化，默认新建 teacher 规格策略。此处 teacher 是原项目的网络尺寸名称，示范者始终是 Navigator。每个批次从回合开头逐段前向传播，段间保留并分离 GRU 隐藏状态。自动起降保留上下文，自动控制帧与补零帧不计入动作损失。

每轮向 `metrics.jsonl` 写入有效帧三轴平均加速度均方误差，单位为 (m/s²)²。`best.pt` 按验证误差最小保存，`latest.pt` 保存最后一轮。动作监督更新共享编码器和动作头，不监督价值、风险或探索方差，风险标志固定为 false。不能用此阶段的风险分或价值评判是否安全。

### 可选的纠偏示范

默认采集使用纯专家控制。若自主飞行偏离示范后难以恢复，可在**仿真采集**时给实际执行的三轴加速度加入独立高斯扰动。下一步由同一专家针对偏移后的状态重新计算指令。训练标签始终是未加噪的专家动作。NPZ 中 `action` 是监督标签，`behavior` 是送入环境的动作，两者都以机体系 m/s² 表示。强扰动可能导致采集成功率下降，需检查各类失败数。

```bash
python -m training.imitation collect --stage straight --stage wall \
  --noise-std 0.5 --episodes 128 --seed 10000 --workers 4 --data training/runs/nav-recovery
python -m training.imitation fit --data training/runs/nav-recovery \
  --init training/runs/nav-bc/best.pt --out training/runs/nav-corrected \
  --epochs 12 --device cuda
```

## 3. 关闭专家独立飞行

```bash
python -m training.evaluate --device cpu \
  --policy bc=training/runs/nav-bc/best.pt \
  --stage straight --stage wall --episodes 20 --seed 9000000 \
  --trace --out training/runs/nav-eval
```

检查 `summary.json` 的成功率、碰撞率、超时率、停滞率和介入次数。用未参与采集的种子。只有实际自主到达才算通过。动作均方误差较低仍可能在长时间闭环中偏航、停车或碰撞。可额外传入 `--policy old=原模型路径` 做同图对照。

## 4. 可选 PPO 微调

```bash
python -m training.train --headless --device cuda --stage wall \
  --init training/runs/nav-bc/best.pt --out training/runs/nav-ppo \
  --lr 0.0001 --steps 409600 --eval-every 40960 --eval-episodes 20
```

这里用 `--init` 加载权重，PPO 独立建立优化器。只有后续完整 PPO 检查点才用于 `--resume`。如需接续后续课程，另加 `--curriculum` 并相应增加预算。微调后仍需回测直线和绕墙。

## 专家动作如何接入

1. 专家在同一个加速度环境里调用 Navigator.fix、scan、fly，用当前信标、机身中心雷达回波和相对限高做三维建图和规划。普通航点切换时重新锁定信标。平台接管降落和复飞后重建导航器。
2. 专家给出世界系目标速度。在每个控制步，采集端使用仿真器当前速度作为教师侧反馈，沿用速度伺服增益 4，按向量模长限制到 5.5 m/s²。用原适配器的姿态估计转换成机体系前、左、上加速度。
3. 默认将这条动作交给原 Env.step 实际执行，记录执行前的六项策略观测和对应动作。专家侧速度真值、规划路径、绝对位姿与地图均不加入策略输入。控制周期内保持动作，物理引擎 200 Hz 推进。原内置速度模式在每个物理步更新伺服并有额外限高保护，两种轨迹不保证完全一致。
4. 轨迹通过成功检查后才用于监督。策略回归原模型投影后的加速度，不直接回归速度或高斯分布的未投影均值。已发布的 PPO、蒸馏与评估入口继续使用原有检查点接口。

运行专项测试可执行 `python -m unittest training.tests.test_imitation`。
