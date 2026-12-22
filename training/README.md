# 单机避障 · 速度训练

`train` 分支的默认训练入口是 `python -m training.train`，从项目根目录执行。程序直接调用仿真引擎，始终无渲染，不需要启动网页。课程、评测和对照实验在 [course/](course/)，旧版训练与蒸馏见 [legacy.md](legacy.md)。

## 选择输出格式

| 使用位置 | 训练参数 | 输入与检查点 |
| --- | --- | --- |
| 本分支仿真、测试与严格 OFF 评测 | `--ego 40`，默认 | 40 维自身状态，`action_space = "velocity_flu_mps_v1"` |
| 需要导入现有 `main` 网页 | `--ego 34` | 原有 34 维速度接口，无动作标记，两个分支都可导入 |

两种设置都输出机体系前、左、上的**目标速度**，单位 m/s。额外六维是由传感器估计的机体系速度和竖直向上方向。40 维速度和 40 维加速度的动作含义不同。训练入口拒绝使用加速度检查点初始化。请保留完整的 .pt 字典和动作标记。

默认教师为 PointNet + 128 维 GRU，221,576 个参数。输入只有 `lidar`、`lidar_mask`、`neighbors`、`neighbors_mask`、`ego` 和 8 维 `beacon`。雷达 594 束，量程 60 m，虚拟墙参与测距和碰撞。策略只能看到当前信标和传感器观测。辅助点数量、介入模式、地图真值、绝对位置及后续航点均不输入策略。

策略每秒决策 10 次，物理每秒积分 200 步。PPO 保留原始高斯采样及其对数概率。对三个分量做 tanh，水平向量投影进单位圆，再乘以 [2, 2, 1]。转入世界系后水平合速度上限 2 m/s，垂直范围 ±1 m/s。物理伺服器的加速度上限仍为 5.5 m/s²。

## 安装与试跑

推荐 Python 3.11 或 3.12，PyTorch 2.6 或以上。已有项目可直接切到 train 并拉取最新提交。新安装示例使用 Linux。

```bash
git clone --branch train --single-branch https://github.com/Shang-Luo/UVA-3D.git
cd UVA-3D
python -m venv training/.venv
source training/.venv/bin/activate
python -m pip install -r requirements.txt
python -m training.train --list
python -m training.train --device cpu --workers 2 --envs 2 --rollout 8 --seq-len 4 --epochs 1 --steps 16 --layouts 1 --max-steps 5 --audit --out training/runs/smoke
```

Windows 下把激活命令换成 `.\training\.venv\Scripts\Activate.ps1`。GPU 服务器可先按 [PyTorch 官方说明](https://pytorch.org/get-started/locally/) 安装适配驱动的版本，再安装根目录依赖。用 `python -c "import torch; print(torch.__version__, torch.cuda.is_available())"` 检查。试跑只检查训练、日志、保存和评测链路。少于 20 个布局或局长不等于 600 步时禁止晋级和选优。

## 开始、续训与复核

先验证 00–09 的绕墙能力。下例保留全部步数的学习率计划，到 09 达标或提前耗尽当前组预算时停止。

```bash
python -m training.train --device auto --workers 4 --ego 40 --seed 17 --until 09 --out training/runs/velocity
python -m training.train --device auto --workers 4 --resume training/runs/velocity/latest.pt --until 18
```

直接跑完整课程可省略第一条的 `--until 09`。要把模型给 `main`，从头使用下面的命令。

```bash
python -m training.train --device auto --workers 4 --ego 34 --seed 17 --out training/runs/main34
```

- `--device auto` 优先使用 CUDA。物理仿真在 CPU 上并行，策略集中推理。12 核服务器可先试 `--workers 8`，再比较每秒步数。设为 0 时在主进程串行运行。
- `--resume` 读取本课程 `latest.pt`，恢复优化器、随机数、课程进展、GRU 和未结束回合。默认沿用原输出目录。可更改设备、进程数和结束课。重新指定 `--steps` 时给出累计总步数，必须为 `envs × rollout` 的整数倍。
- `--init PATH` 用速度 teacher 权重另开实验，重置优化器。34 维升级到 40 维时将新增输入列初始化为零。修改奖励、动作语义或采样配置时请使用新目录。无合格初始模型时从 00 开始。
- `status.json` 中 `group_budget` 表示当前组预算耗尽。先看失败轨迹、过墙率和配对评估，再决定是否追加。如确认需要增加 204,800 步，续训时传 `--extra-budget 204800`，必要时同步提高 `--steps`。追加量为累计值。程序不会以预算耗尽为由自动晋级。
- 终端每次更新输出 loss、策略损失、价值损失、熵、KL、学习率和步速。当前场景采样时长可按剩余步数除以 `steps_per_s` 粗估。还要另外计算评测、保存和场景复杂度带来的时间。预算不保证收敛。

## 课程与场地

| 课号 | 训练内容 | 该组新增决策步预算 |
| --- | --- | ---: |
| 00–01 | 直线，左右镜像折线从 1 到 4 m | 409,600 |
| 02–04 | 3 m 墙，先双点，再撤出口点 | 819,200 |
| 05–09 | 自主选边，逐次增宽到 4.5、5.5、6.8 m，恢复原场地和随机墙 | 2,048,000 |
| 10–13 | 越墙与下穿，单门、双门、错位三门 | 2,457,600 |
| 14–17 | 竹林、集装箱洞口、门林组合、降落复飞与多任务 | 3,276,800 |
| 18 | 10 类原题均匀混合，逐类判定 | 1,228,800 |

运行 `python -m training.train --list` 查看各子课、档位、引导布局、A/B/C/D 比例、主测模式和累计预算。支持 `--start 07.2 --until 09` 进行分段实验。启动新课时沿用上一课连续达标时的模型。

- 直线和绕墙的 P0 至 P4 净宽依次为 30、24、20、16、13 m，两端净距分别是 12、10、8、5、3 m。封闭关卡仅改变两端净距，保持横向封堵。集装箱保留净宽 12.2 m 和限高 6.5 m。P4 验收直接调用本分支保留的原题生成器。
- 绕墙引导点距墙中心前后各 2 m，横向在宽侧边缘外 1.35 m。辅助半径从 0.60 m 缩到 0.45 m。先撤出口，再撤入口。正式题目保留原任务的降落、复飞和航点。
- A 有辅助点且允许制动，B 有辅助点且关闭制动，C 无辅助点且允许制动，D 无辅助点且关闭制动。开关按回合固定。ON 只根据传感器预测扫掠路径，在危险时请求零速度，使用 0.15 m 退出余量，绝不替模型选边。持续干预超过 2 s 且没有进展会记录为依赖。OFF 跳过制动、近点减速与指令变化率限制，强制检查改写次数为零。物理限幅、碰撞、禁飞高度和平台起降始终有效。课程中越过限高面记为碰撞，旧版网页的自动限高减速不参与训练。
- 00 只采当前课，此后通常按当前 70%、旧障碍 20%、基础课 10% 重新采集。没有旧障碍时份额归当前课。旧课关闭制动。08 起旧障碍撤去辅助点。直线或已通过的原始绕墙题连续两次退步超过 10 个百分点时暂停晋级，改用 50% / 40% / 10%。
- 默认 16 环境 × 128 步，序列长度 32，每批 16 条序列，最多 3 轮 PPO 更新，KL 过大提前停止。折扣 0.99，GAE 0.95，初始学习率 0.0003，线性降至 10%。累计上限 10,240,000 步。未用步数可结转。建议用 17、29、43 分别训练并报告所有种子的结果。

## 奖励与选模

默认 `--reward base` 为碰撞 −100、每个通过的航点 +10、自主每步 −0.01、同一目标距离进度 ×2，另有净空和动作变化成本。超时使用截断自举。日志保留原始分项，计算优势时乘以 0.01。

若关闭制动仍频繁停车，可在同一起点另跑 `--reward R1`。最终点替换为 +30，辅助点合计 +4，自主每步 −0.02，连续 3 秒实际行程不足 0.3 m 时每步额外 −0.05。切点、平台接管或实际恢复运动后解除。另加 `--intervention-cost 0.02` 可独立测试明显制动的代价，默认关闭。

每 40,960 步及停止时使用策略均值评测。开发集为 20 个固定布局及各自镜像。绕墙按两侧分别要求 20 局中至少 18 局成功、至多 1 次碰撞、至多 1 次超时。其他题目要求至少 40 局并满足相同百分比。每课需要连续两轮通过，00 用 D，01–04 用 B，05 起用 D。配对测试比较 A−B、C−D 和 B−D 的成功率差，超过 10 个百分点记录警示。通过门洞等专项还须依次穿过指定截面并留足机体净空。

| 输出文件 | 用途 |
| --- | --- |
| `config.json`、`train.log`、`metrics.csv`、`metrics.jsonl` | 参数、运行日志、每次更新的 loss 与吞吐 |
| `episodes.jsonl`、`modes.jsonl` | 完整回合及分模式的碰撞、停车、穿越、介入、到点时间、奖励 |
| `validation.jsonl`、`diagnostics/` | 配对结果、分侧统计、退步与晋级判定、各模式首条失败轨迹 |
| `latest.pt`、`final-课号.pt` | 可恢复的完整断点，以及每课停止或达标时的权重 |
| `diagnostic-课号.pt` | 零成功或短试跑的诊断快照，仅排障使用 |
| `best-guided-课号.pt`、`best-autonomous-课号.pt` | B 与 D 分别选优，须有成功且碰撞率不超过 5%，按最弱侧、总成功率、低碰撞和耗时排序 |
| `passed-课号.pt`、`best.pt` | 连续两次通过主测的权重，只有 18 达标才产生全局 best |
| `actions.pt` | 开启 `--audit` 后保存最近一批原始动作及概率、机体系速度、世界系请求、下发、执行值、有效步和接管计数 |

## 配对对照和正式评测

下列对照命令使用同一初始化、布局序列、奖励和总交互预算。每个子课运行相同数量的完整批次。T0 固定 P4，T1 逐步缩场，T2 加入引导与撤点，T3 另允许制动。最终统一测 P4 原题绕墙 D。结果见 `comparison.json`，按过墙率、成功率和停车率比较。固定预算对照不会触发自动晋级。

```bash
python -m training.course.compare --init training/runs/velocity/passed-00.pt --updates 1 --device auto --out training/runs/ablation
python -m training.evaluate --course training/runs/velocity/passed-09.pt --lesson 09 --split dev --workers 4 --out training/runs/wall-check
python -m training.evaluate --course training/runs/velocity/best.pt --split final --workers 4 --out training/runs/final-check
```

使用已经生成的权重路径。开发评测可加 `--primary-only` 只测主模式。训练布局 ID 从 10,000,000 开始，开发集从 2,200,000 开始，盲测从 5,900,000 开始，平台兼容集从 9,000,000 开始。最终锁定模型后再跑 `final`，避免拿盲测结果调参。

- `blind/report.json` 使用未供选模的原始 P4 题，每类 100 局，共 1,000 局。各类分别要求成功率至少 90%、碰撞和超时各不超过 5%。
- `platform/report.json` 使用与扩大虚拟墙后的 main 相同的 10 × 20 个布局，以课程 OFF 控制执行。此报告只检查布局兼容性。可用 `--split blind` 或 `--split platform` 单独运行。

## 网页复查

```bash
python main.py --host 127.0.0.1 --port 3000 training/runs/velocity/latest.pt
```

进入「测试模式」，关掉「程序干预」和「变化率限制」。本分支的 40 维速度模型支持复现 D 的动作链。网页默认题库为原尺寸 P4，主分支为扩围版本。34 维旧接口在网页中保留近点减速，结果可能与训练 OFF 不同。可直接用命令行评估做统一比较。详见[测试说明](../docs/testing.md)。

## 回归测试

```bash
python -m unittest discover -s training/tests -v
python -m unittest discover -s tests -v
```
