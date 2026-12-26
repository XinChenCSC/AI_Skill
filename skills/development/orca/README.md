# Orca 技能导航

[上游版本](https://github.com/stablyai/orca/tree/5b10f47377d49440fea3b8f1f1bd50e103b10d03) · [MIT 许可](LICENSE) · [完整源码](https://github.com/XinChenCSC/orca/archive/5b10f47377d49440fea3b8f1f1bd50e103b10d03.zip)

按任务选择下表中的一份说明。使用前确认当前设备已安装 Orca，并具备相应的设备或工单连接。导入技能不会安装应用，也不会授权操作其他工作区。

## 工作区和任务

- [管理工作区与终端 · orca-cli](orca-cli/SKILL.md)
- [隔离各工作区环境 · orca-per-workspace-env](orca-per-workspace-env/SKILL.md)
- [分派和回收任务 · orchestration](orchestration/SKILL.md)

## 设备和窗口

- [iOS 模拟器 · orca-emulator](orca-emulator/SKILL.md)
- [Android 与 adb · orca-emulator-android](orca-emulator-android/SKILL.md)
- [应用窗口操作 · orca-computer-use](orca-computer-use/SKILL.md)

## 工单

- [已连接的 Jira · jira-tickets](jira-tickets/SKILL.md)
- [Orca CLI 的 Jira · orca-jira](orca-jira/SKILL.md)
- [Linear 工单 · linear-tickets](linear-tickets/SKILL.md)
- [Orca CLI 的 Linear · orca-linear](orca-linear/SKILL.md)

## 扩展和展示

- [开发插件 · orca-plugin-authoring](orca-plugin-authoring/SKILL.md)
- [聊天内图表 · orca-chat-visuals](orca-chat-visuals/SKILL.md)

## 源码与升级

[完整仓库](https://github.com/XinChenCSC/orca) 包含源码、分支、标签和提交历史。[版本记录](source.json) 固定本次核对的提交和源码树。上游后续提交需另行同步。

普通克隆已包含全部技能。需要桌面程序源码时，在技能库外的空目录运行 `git clone --revision=5b10f47377d49440fea3b8f1f1bd50e103b10d03 --depth 1 https://github.com/XinChenCSC/orca.git`，或使用上方完整源码链接。

升级时先检查上游变更和许可证。同步 skills 下的技能以及 resources/native-chat-visuals/skills 下的聊天展示技能，再一起更新 LICENSE、固定版本、导航与来源链接。保留同类工单技能的原始名称，按各自的适用环境选择。

兼容性说明：orca-chat-visuals 的上游 user-invocable 标记移到 metadata 保留。Codex 不会据此限制调用，仅在具备 Orca 聊天环境时使用。其余技能保留上游文件内容。

## 克隆验收

分别核对远端分支和本地副本。下载临时文件不能证明克隆完成。先确认本地 HEAD 可解析，再将目标提交和源码树与 [source.json](source.json) 比对。固定版本的浅克隆适合查看源码。若需完整历史，还应确认仓库非浅克隆、未启用部分克隆，并检查对象完整性与所需分支。

## 分叉同步

比较前记下两端提交。以分叉为基准、上游为目标时，ahead 表示上游领先。反向比较并核实共同祖先等于分叉当前提交，才能确认可快进。执行前再查两端，若已变化就重新比较。遇到分叉或审批阻塞时保留现场。
