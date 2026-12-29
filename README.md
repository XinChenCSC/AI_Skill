# Xin 的 AI 技能库

[工作原则](SKILL.md) · [个人偏好](skill-know-xin.md) · [每日记录](daily/) · [同步方式](SYNC.md)

## 交给下一个 AI

> 请读 README.md 和 task-ios-market-research.md，按其中的 Skill 接力。先说清已证实的需求、仍缺的付款证据，以及接下来能直接做的实验。

[第九轮 · 触觉玩法和36项排名](daily/2026-12-27/Round9.md) · [戒烟第八轮与31项排序](daily/2026-12-27/Round8.md) · [戒烟第七轮及对照原型](daily/2026-12-27/README.md) · [戒烟产品六轮研究](daily/2026-12-26/README.md) · [小游戏创意库](daily/2026-12-26/Game-Ideas.md) · [收货原型验证](daily/2026-12-21/README.md) · [iOS 项目接力](task-ios-market-research.md) · [历轮结论](skills/product/ios-market-research/references/history.md) · [市场对照表](skills/product/ios-market-research/references/ranking.tsv) · [已研究队列](skills/product/ios-market-research/references/next.md)

## 按用途找技能

### 开发与测试

[Muse-tan · X 帖子、Instagram 单帖和 iOS PDF](skills/development/muse-tan/SKILL.md)

[Prompt Optimizer · 本地优化提示词和验证模型连接](skills/development/prompt-optimizer/SKILL.md)

[Orca 完整代码库](https://github.com/XinChenCSC/orca) · [Orca 技能导航](skills/development/orca/README.md) · [克隆验收](skills/development/orca/README.md#克隆验收) · [分叉同步](skills/development/orca/README.md#分叉同步) · [iOS 模拟器](skills/development/orca/orca-emulator/SKILL.md) · [Android 模拟器](skills/development/orca/orca-emulator-android/SKILL.md) · [工作区管理](skills/development/orca/orca-cli/SKILL.md)

### 个人偏好与协作

[了解偏好](skill-know-xin.md) · [选择技能](skill-ask-matt.md) · [任务协调](skill-chief-of-staff.md) · [对话交接](skill-handoff.md) · [Claude](skill-claude-handoff.md) · [工作复盘](skill-retro.md) · [澄清误解](skill-wait-what.md)

### 产品研究与商业验证

[iOS](skill-ios-market-research.md) · [查证资料](skill-research.md) · [Shopify](skill-shopify-geo-pilot.md) · [验证原型](skill-prototype.md) · [业务建模](skill-domain-modeling.md)

### 需求澄清与项目计划

[追问计划](skill-grill-me.md) · [结合文档追问](skill-grill-with-docs.md) · [设计访谈](skill-grilling.md) · [梳理流程](skill-loop-me.md) · [决策问卷](skill-to-questionnaire.md) · [需求规格](skill-to-spec.md) · [拆分任务](skill-to-tickets.md) · [大型项目规划](skill-wayfinder.md) · [开发流程设计](skill-software-factory.md)

### 开发、架构与质量

[实现需求](skill-implement.md) · [按规格实现](skill-implement-spec.md) · [代码设计](skill-codebase-design.md) · [架构改进](skill-improve-codebase-architecture.md) · [故障定位](skill-diagnosing-bugs.md) · [测试驱动开发](skill-tdd.md) · [代码审查](skill-code-review.md) · [问题分流](skill-triage.md) · [合并请求说明](skill-pr.md)

### 工程工具与配置

[Git](skill-git-guardrails-claude-code.md) · [测试迁移](skill-migrate-to-shoehorn.md) · [工程技能配置](skill-setup-matt-pocock-skills.md) · [提交前检查](skill-setup-pre-commit.md) · [模块边界](skill-setup-ts-deep-modules.md) · [交互式命令向导](skill-wizard.md)

### 写作、文档与教学

[文档质量](skill-perfect-docs.md) · [AI](skill-writing-for-agents.md) · [素材提取](skill-writing-fragments.md) · [文章结构](skill-writing-shape.md) · [段落写作](skill-writing-beats.md) · [概念教学](skill-teach.md) · [练习搭建](skill-scaffold-exercises.md)

## 你怎么用
- **接力：先读 README，再继续「任务名」**。换 AI 时，只给它这个文件夹的权限；只能收附件的 AI，就发相关 Markdown，请它返回同名更新文件。
- **调用「技能名」**。AI 从 `skill-*.md` 的标题和描述找匹配项。比如 `teach`、`diagnosing-bugs`、`tdd`。不知道叫什么就说：**接力，从 AI-Memory 选合适的 Skill。**
- 想让 AI 先了解你，就读 [认识 Xin](skill-know-xin.md)。只有明确的长期偏好才更新这份文件。
- [通用工作原则](SKILL.md) 始终适用。导入的 Skill 是参考，不会自动安装插件、运行模板、上传资料或联系别人。

## 给 AI：开始前
1. 列出同目录的 `task-*.md`，只打开匹配的任务。没有才建 `task-简短主题.md`；有就接着改，不造 v2，不为同一任务重复建档。临时问答不用记。
2. 先读「下一步」「已确认」「卡点」，再核实会变的事实。从第一个未完成动作继续；状态是「暂停」就不自动重开。旧记录不是发邮件、付款或发布的授权。

## 给 AI：有实质进展就写回
- 完成一步、发现卡点、暂停或交付时，更新原文件。没变化就不写，每日只在 daily/YYYY-MM-DD/README.md 归纳有价值的变化，也不用 Xin 填表。
- 「已确认」写结果和出处；失败尝试只留能避免重做的原因。「下一步」写成接手者可以直接做的一句话；完成时标「完成」，下一步写「无」。
- 写前重读原件，保留 Xin 最新的决定；发现并发改动时只合并不冲突的内容。写后读回核对。没有写权限时，返回同名更新稿，不说已保存。
- 不复制聊天全文，不存密码、验证码或密钥。回报只说结果、下一步或必须 Xin 决定的事。

### 新任务模板（AI 负责填写）

```markdown
# 任务名
- 状态：进行中 / 等待 / 暂停 / 完成
- 更新：YYYY-MM-DD
- 目标：
- 已确认：
- 下一步：
- 卡点：
```

## 给 AI：可复用方法另存为 Skill
- 实测有效、以后还会用的方法，才写成根目录 `skill-简短名称.md`；同用途已有文件就更新。包含脚本和数据的技能放在 skills/类别/名称/，根目录保留入口，并在首页归类。
- 写清用途、最短步骤、怎么算做成、权限限制和必要的出处。一次性的进度留在该任务，不混进 Skill。

重建说明：导入技能来自仍在的本地 gitProject 原稿；个人说明和项目接力是按已核实对话重建的，不是从回收站恢复的原文件。
