# 戒烟工具第七轮 · 2026-12-27

[第九轮单手触觉、36项排名及新创意](Round9.md) · [继续阅读第八轮和31项排名](Round8.md)

本轮问题是成年人在同一种真实触发情境下，会不会再次主动选择短互动。暂缓开发养成经济、排行榜与付费游戏包。没有真人测试、成交、续费、临床效果或竞品净收入数据。

## 竞品和付费证据

本轮按已知 ID 定向检查，非全市场排名。Apple RSS 取美、英、加、澳各区最新首页，按应用和评论 ID 去重。单条 entry 是对象时按一条处理。表内链接为抽样入口，会滚动。原文与索引仅留在本地，不上传个人资料。

|应用与 Apple ID|去重样本|产品判断|
|---|---:|---|
|[Smoke Free](https://apps.apple.com/us/app/id577767592) 577767592|200|[美国区](https://itunes.apple.com/us/rss/customerreviews/page=1/id=577767592/sortby=mostrecent/json)有用户喜欢养龙和游戏。[加拿大区](https://itunes.apple.com/ca/rss/customerreviews/page=1/id=577767592/sortby=mostrecent/json)有买断用户看重追踪和提醒。B 级买断自述，不能归因给游戏。|
|[Nixt](https://apps.apple.com/us/app/id6809246241) 6809246241|3|[美国区](https://itunes.apple.com/us/rss/customerreviews/page=1/id=6809246241/sortby=mostrecent/json)有用户认为游戏与分数提醒让自己愿意记录冲动，付费描述指向同类产品，未证实为 Nixt 付款。|
|[QUIT Stop Smoking SOS](https://apps.apple.com/us/app/id6751841156) 6751841156|5|[加拿大区](https://itunes.apple.com/ca/rss/customerreviews/page=1/id=6751841156/sortby=mostrecent/json)有人喜欢打开就能选活动或等待。[美国区](https://itunes.apple.com/us/rss/customerreviews/page=1/id=6751841156/sortby=mostrecent/json)有早期付费墙投诉。美国区 Lookup 1.4.5 将游戏与教练、呼吸组合销售。D 级供给，不能证明转化。|
|[PuffKill](https://apps.apple.com/us/app/id6754280314) 6754280314|2|[加拿大区](https://itunes.apple.com/ca/rss/customerreviews/page=1/id=6754280314/sortby=mostrecent/json)有人喜欢间隔计划、日记和游戏，换机后担心无法继续。[英国区](https://itunes.apple.com/gb/rss/customerreviews/page=1/id=6754280314/sortby=mostrecent/json)有游戏好评。C 级需求，未证明长期付费。|
|[CigPause](https://apps.apple.com/us/app/id6830600001) 6830600001|0|本次未取到评论，不能推断没有用户。|

另一个未核实 ID 286441923 无评论，排除。共 210 条，203 条与上轮本地原始 RSS 缓存按评论 ID 匹配。未匹配的 7 条来自 SOS 和 PuffKill，不等于 7 名新增客户。美区 Google Trends 对 quit vaping 的近 12 个月查询返回 429。YouTube 复核旧样本，不新增计数。[午饭递烟场景](https://www.youtube.com/watch?v=kZBarof-tA4)沿用[上轮创意](../2026-12-26/Game-Ideas.md)。下载、收入、趋势仍未知。

## 为什么先比较文字和互动

[随机试点](https://pubmed.ncbi.nlm.nih.gov/31536384/)提供游戏组 16 人，25% 没玩过，38% 在超过三分之一的观察日玩过。受试者同时得到贴片与咨询，样本很小。[Quittr 试验](https://games.jmir.org/2020/4/e23734/)共 175 人，干预组平均总使用时间 3502 秒，对照组 797 秒，留存和吸烟结局差异未达显著。二者都未直接验证本原型。

[玩家自述](https://www.reddit.com/r/QuitVaping/comments/1v8nvjy)提示对局间隙容易想吸电子烟。[另一讨论](https://www.reddit.com/r/QuitVaping/comments/1qyu3im)中也有人用游戏分心。新创意 29「局间暂停」让用户选一个离开屏幕的动作，避免连胜奖励。30「只等一下」给不愿操作的人直接退出的选项。31「换机带走」只导出自选应对卡，待验证是否比云同步更受欢迎。均为设计推断。

## 可立即试用

下载 [Pause.html](Pause.html) 用浏览器打开。仅成人，默认本地保存，演练与真实使用分开。不要上传导出的个人记录。页面随机固定文字或互动组，覆盖饭后、局间、咖啡。通过脚本模拟两组流程，尚未做真人或跨设备验证。若本地存储不可用则不纳入跨日分析。

计划先用无广告的场景演示短片和经版主许可的成人社群招募。按渠道记录展示、首次真实使用、再用和人工时间。以同设备同场景首次真实启动者为分母，后续 7 天不同自然日再次真实启动者为分子；另记是否再次遇到相同场景。跳过、不适、未再遇到与主动退出单列。相同文案与视觉，改变选择方式。计划每组至少 20 名有效首次用户，仅作可用性筛查。互动组不优于文字或不适增加则暂停扩充；样本不足不判断。意愿按钮不算复用，游戏时长不算效果。

核心入口免费。先测试历史回顾和自定义场景，分别展示年订阅和买断意向页，不扣款。用真实购买、退款与续费判断商业性。以下沿用[收益模型](../../skills/product/ios-market-research/references/economics.md)，假设获客 5 美元、月服务成本 0.10、年留存 30.7%、每月 20 工时，非实测。月目标 3000 美元，所需活跃年付用户向上取整。

|假设年费 USD|现金口径|扣工时|再预留 25%|
|---:|---:|---:|---:|
|19.99|3175|3788|5014|
|29.99|1869|2230|2951|
|39.99|1325|1580|2091|

低价依赖规模。若使用在戒断后自然减少，先比较买断和阶段性方案，不能直接推断年订阅有优势。
