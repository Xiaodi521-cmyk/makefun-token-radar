# Token Radar（make.fun token-radar-01）

## 目标
- 拿第一，头名 $1,000；总奖池 $1,325（第 1 名 $1,000，2-5 名各 $50，6-10 名各 $25）。
- 截止 2026-12-14 18:00 CST，过期不候。

## 评分方式
- **AI 裁判两两对决胜率，不是标题自报 AUC。** 裁判只比两份 dossier 里的概率排序质量，不吃 UI、农场文案、解释面板；展示层只留作人工复核兜底。
- 优先冲排序质量：以分层 K 折均值 AUC 为目标，随机 AUC + 时序 AUC 两个一起报；最大隐患是时序 AUC 只有 0.533、随机 0.718 虚高。
- 最后一次提交（截止前）算最终成绩。

## 提交次数（省着用）
- 总限 10 次，每天最多 5 次；已交 5 次，还剩 5 次。

## 拿第一的可实测标准
- 模型：分层 K 折均值 AUC 上涨、区间变窄，随机 AUC 与时序 AUC 差距缩小；单次划分高分不算数，三遍重建 dossier byte-identical 才锁定。
- 顺序：筛特征 → 校准 → 固定种子 bagging → 对比预训练（自然配对，不造样本不加噪声）。
- 裁判胜率（本地可测的证据）：农场计划每行步骤具体、有成本、有耗时；
  Live 页行数与正文一致；详情截图农场步骤可见；过滤截图有行；链筛选可用。

## 已提交版本
- radar-4：01a25718-d281-72d3-a215-2229bc27308c，commit 6af57c2（保底）。
- radar-8：01a25fa3-53fd-71fb-8dac-d1858be7f2bd，commit 9b635ea（农场去模板化），当前最终已交。
- radar-9：本地 commit 5fdeb47，未交（Live 128 行、详情农场前置、过滤重拍）。
- radar-10：本地 commit b71390b，未交（板子 9 行、详情 5 步、Skip 111、链筛选器）。
- radar-11：本地 commit e3e12a0，未交（Live 可搜可排、第 4 张模型面板截图、详情 6 步、Hallmark FAIL 已修）。
- radar-12：本地 HEAD 482f484，未交，当前最终候选，等用户点头（k=20 收缩，三遍一致锁定）。

## 模型现状（radar-12，2026-12-10 21:43）
- 类别发币率收缩 k=5→20（唯一模型改动）；随机 AUC 0.7315、时序 AUC 0.5789、差距 0.1526、K 折均值 0.7399；时序 Brier 0.2046。
- cat_logit 是伪相关特征（随机有效、时序有害，单特征时序 AUC 0.4846），靠收缩处理，二元删除已证伪回退。
- 已回退：Bagging B=100、成对排序、all8 加 3 特征；主导波动在训练数据构成，不在拟合器噪声。
- 下一步：固定流程对比预训练（已设计未跑）。

## 改进方向（按用户 2026-12-10 21:12 定）
- 先冲排序质量（筛特征 → 校准 → bagging → 对比预训练），每版第一件事双跑核对 dossier.json，Gate7 与提 AUC 同步做。
- 展示层继续做完留作人工复核兜底：农场计划去模板化、Live 页、详情截图、过滤截图、链筛选器、事实面板。

## 红线
- 不用外部数据冻进程序（违规）；不编造数字；不花钱；不代操作账号。
- 每次提交前：实测达标 → 自检一轮 → 直接提交 → 只报编号。

## 关键文件
- 代码：main.ts、lib/model.ts、dashboard/、vendor/makefun-board.ts
- 报告：history/radar_theory_v2.md、history/new_ideas_2026-12-10.md、
  history/new_ideas_rerun_2026-12-10.md、history/radar8_done_2026-12-10.md、
  history/radar9_2026-12-10.md、history/radar10_2026-12-10.md、
  history/radar11_2026-12-10.md、history/radar12_2026-12-10.md
- 提交：node kit/token-radar-01-kit/cli/makefun.mjs submit（--repo-url，勿用 --source）
