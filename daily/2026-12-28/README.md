# 2026-12-28 · 戒烟工具第十轮

后续见[第十一轮主动回访、付费证据和原型进度](Round11.md)与[47 项榜单](Ranking11.csv)。

## 小憩开发交接

根据当日项目构建和回归测试，v0.2 的 iOS 模拟器编译、小组件嵌入和链接注册检查通过。桌面与锁屏入口只展示快捷操作，避免显示私人记录。

v0.3 加入材质反馈、碰撞声、每日减烟记录、时段分析和基于自评的玩法建议。浏览器已验证旧数据兼容、跨日计算、手动记录去重、建议过滤和离线音频波形。主动记录与游戏自评分开统计；没有时间的历史数据不推算时段。少抽量和估算节省只计已填报的完整日期。

下一步单独验证 v0.3 原生构建，再用真机检查材质手感、静音和组件跳转。推荐对主动回访的影响仍未知，沿用[第十一轮验证方案](Round11.md)。源码和测试明细保留在私有项目。

承接[第九轮](../2026-12-27/Round9.md)。先测一个动作、两个时机。指尖传物是动作，收尾仪式和清晨开窗先分别作为饭后、清晨入口。等候作为探索场景。暂缓做连续签到、无限关卡和订阅。

## 有什么证据

- [随机试点](https://pubmed.ncbi.nlm.nih.gov/31536384/)共 30 人，均有贴片和咨询，游戏组 16 人中 25% 没玩，只有 1 人在至少 80% 的观察日玩过。玩后比等待时烟瘾降幅更大，但样本小，日吸烟量组间差异证据弱。商业游戏的结果不能外推到拨珠或触觉。
- [DistractMe 定性研究](https://pubmed.ncbi.nlm.nih.gov/25099632/)中，使用者更常采用应对提示。保留文字对照；若它胜出，再单独测试同伴提示。研究没有验证本原型文案。
- [GlissDrop](https://apps.apple.com/pl/app/id6843484638)已有磁吸滑块、阻尼刻度和强度调节。[Fidget Jar](https://apps.apple.com/us/app/id6838754882)已有不同玩具的触感和每日轮换。按档震动本身很难构成差异。尝试让用户在饭后快速做完动作并离开。
- 公开评论抽查见下表。英区 12975493207 抱怨可免费使用的内容很少。美区 10209682405 提及购买与日常使用，但[完整商店评论](https://apps.apple.com/us/app/id6447698799)还谈到实体配件，排除出软件购买证据。无法判断触觉单项支付意愿，也无法推出留存、真实营收或买断优于订阅。

### Apple RSS 当日快照计数

各区按最新排序首页返回条数，未跨页或跨轮累加。零仅表示本次无条目。链接滚动更新。

|应用|美国|英国|加拿大|澳大利亚|
|---|---|---|---|---|
|Fidget Pro|[27](https://itunes.apple.com/us/rss/customerreviews/page=1/id=6447698799/sortby=mostrecent/json)|[4](https://itunes.apple.com/gb/rss/customerreviews/page=1/id=6447698799/sortby=mostrecent/json)|[0](https://itunes.apple.com/ca/rss/customerreviews/page=1/id=6447698799/sortby=mostrecent/json)|[1](https://itunes.apple.com/au/rss/customerreviews/page=1/id=6447698799/sortby=mostrecent/json)|
|GlissDrop|[0](https://itunes.apple.com/us/rss/customerreviews/page=1/id=6843484638/sortby=mostrecent/json)|[0](https://itunes.apple.com/gb/rss/customerreviews/page=1/id=6843484638/sortby=mostrecent/json)|[0](https://itunes.apple.com/ca/rss/customerreviews/page=1/id=6843484638/sortby=mostrecent/json)|[0](https://itunes.apple.com/au/rss/customerreviews/page=1/id=6843484638/sortby=mostrecent/json)|
|Fidget Jar|[0](https://itunes.apple.com/us/rss/customerreviews/page=1/id=6838754882/sortby=mostrecent/json)|[0](https://itunes.apple.com/gb/rss/customerreviews/page=1/id=6838754882/sortby=mostrecent/json)|[0](https://itunes.apple.com/ca/rss/customerreviews/page=1/id=6838754882/sortby=mostrecent/json)|[0](https://itunes.apple.com/au/rss/customerreviews/page=1/id=6838754882/sortby=mostrecent/json)|

## [Pebble.swift](Pebble.swift) · 原型与验证

在 Xcode 新建 iOS 17+ SwiftUI App，用该文件内容替换生成的 App 入口，保留唯一 @main。真机先用演练模式。Windows 仅做文本结构检查，编译、手感、不同屏幕及后台行为待验。无联网逻辑，正式模式记录存在 UserDefaults，可清空，未加密，不录姓名。演练不落盘。

- A 静默，B 同视觉同手势，仅珠子变位请求轻触，C 简短文字等待。每次独立随机，关闭反馈或不支持时仅 AC。系统可能抑制反馈，需另问是否感受到。ABC 与 AC 分开分析。切后台单列，不能视为失败。
- 首先在同一设备上测试边缘拖动、停在原槽、快速横扫、关闭触觉、锁屏、提前退出和清空。变位数只计事件，不作效果指标。
- 建议观察一周。每人各场景按首次分组，查看后续不同日期同场景再次主动开启的人数，不能按返回后新随机的组归因。另问是否再遇该场景、是否被提醒；未再次暴露单列。本机日志仅能显示再次使用，不能自动判明主动性。即时反馈分别列减轻、一样、更强、不适及缺失，不以停留时长论成败。
- 若 B 无复用优势或不适更多，先留 A；若 C 一样好，优先文字。若反馈不一致，不急于选胜者。仅在平静时测试一次性材质包与持续更新计划，分开记录口头意向、成交、退款和续费。没有真实交易数据前不做收入预测。

## 备选创意（设计假设，未重排）

45 饭后归匙：用拇指把小勺滑回托槽，落定后出现离桌提示。
46 晨光百叶：推开一格百叶，松手静止，避免连续奖励。
47 空档停靠：等候时沿短轨把珠子推入任意凹槽，随时收起，不要求完成。
