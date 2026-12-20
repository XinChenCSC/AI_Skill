# 第十二轮 · 2026-12-19

[132 项总榜与逐项来源](ranking-12.tsv) · [第十一轮快照](ranking-11.tsv) · [检索](queries12.tsv) · [应用](competitors.tsv) · [评论编号](evidence.tsv) · [情景](scenarios.tsv) · [支持与增长压力测试](sensitivity12.tsv)

## 先试什么

先试 [混箱核对原型](../assets/MixedPO.html)。不承诺自动分配：两张采购单订了同一个货号，收到的总数少于订货量时，只看数量无法确定哪一单短了。保留采购单明细与未分配差额，让店员决定。仅本机运行，格式见样例，不解析带引号的复杂 CSV。测试已覆盖总数相同但错码、跨单人工分配、重复行、单外货号和无效件数。

1. **OrderCheck** 仍第一。[印花店混箱求助](https://www.reddit.com/r/SCREENPRINTING/comments/1bi19d7) 直接对应多张采购单逐一搜索。帖子早于本轮，不能当作现版缺陷。[Printavo 当前收货说明](https://support.printavo.com/hc/en-us/articles/46723949309723-4-12-Receiving) 已提示同一商品横跨订单，[DecoFlo](https://check-in.decoflo.com/faq) 需要相应 API 权限。用脱敏旧单计入导出和整理时间，若原系统一样快或没有可用导出则停。[创始人历史收入](https://bruceackerman.substack.com/p/tips-bootstrapping-to-1m-arr-and-beyond-d65a29860a4c) 属于整套软件。
2. **餐厅进货核价** 新增第二。行业媒体报道 [Restaurant365 在 2023 年收入过亿美元](https://www.ocbj.com/technology/restaurant365s-bigger-menu-buys-expandshare/)，为公司口径。[MarginEdge](https://www.marginedge.com/pricing/) 每店每月 350 美元，有 App 付费及取消投诉。不同品牌不能互证收入。先测每箱件数变化后单位成本、约定价与实收差异。对照 [已有扫描工具](https://www.chefiq.ai/)，找使用成本表的小店。对账频繁且容易量化，但若必须人工修正 OCR 则降级。
3. **CutCheck** 从第二到第三。[导入与标签](https://cutlistevo.com/guide/) 已有，仍需复现漏件。比餐饮少一个数据清洗难题，但低价替代和项目间隔限制续费。TreeQuote 沿用上轮证据。
4. **啤酒桶** 排第五。[真实讨论](https://www.reddit.com/r/TheBrewery/comments/ffwt9i) 和扫码反馈支持使用，不能证明持续付费。[Kegshoe](https://kegshoe.ca/keg-tracking-spreadsheet) 提供免费表和每月 40 美元起的方案。只试客户换桶、部分返还和押金差异。若现成表足够则停。
5. **CoffeeCheck** 从第三到第六。[RoasterBridge](https://roasterbridge.com/) 已涵盖批发、Shopify、CSV 和分装。[弃订自述](https://www.reddit.com/r/roasting/comments/1tgw5py/software_stack_help_for_midsize_roaster/) 只支持整套软件有购买史。仅保留烘完后改单复核。
6. **自动售货机** 排第七。[Nayax 2025 财报](https://ir.nayax.com/news/news-details/2026/Nayax-Reports-Fourth-Quarter-and-Full-Year-2025-Results/default.aspx) 全公司 SaaS 收入 1.131 亿美元，不能归于现金差额功能。[VendSoft](https://www.vendsoft.com/pricing/) 已能分机核对刷卡和现金。只测混用机器且可导出数据的小运营商。

另有两个竞争可能较小但付款证据弱的方向。鲜花索赔有 [Mayesh 的 24 小时联系要求](https://help.mayesh.com/what-should-i-do-if-i-receive-damaged-or-incorrect-product)，不能推广给所有供应商。澳洲有 [托盘审计服务](https://www.propallet.com.au/services/pallet-account-audit/)，可能主要需要人工代办。未核实独立工具的续费率。若首要目标是减少客服时间，先测鲜花索赔模板。

## 范围和局限

覆盖上轮指定 20 项。新增餐饮拒收贷项（由 MarginEdge 对账产品发现）、货车等待费（从超期计费延伸）、包裹延误退款（从漏退追踪延伸）。餐饮两个流程可能共用客户。新项、旧前三均在总榜标记 12，其余 106 项沿用旧资料。见 [队列](next.md)。名次为主观试验顺序，未测市场份额。价格列为拟测年费，非竞品价格。每行提供买家、复用点、损失假设、集成条件、渠道、退出条件与链接。D 级主要据供给提出假设。直接收入、付费证词、产品定价、低星不能相互替代。

美区 31 词返回 1,148 行，按 Apple ID 去重 1,040 款。关键词人工选样 39 款含邻近及误匹配产品，不以检索数量作竞争指标。美英加澳 RSS 首页共 470 条不同评论，237 条与旧采样重合。留存公开索引仅含引用编号。低星为一二星，不能推断用户总体。Sensor Tower 15 个区间，24 个 429。AS 是第三方累计下载与月收入估算，ST 是另一模型月估，均不含可验证的企业总收入。YouTube 搜索 403、Trends explore 429，无增长结论。英文市场偏重，旧评论不代表当前版本。

## 低成本验证和盈利门槛

按 [收益参数](economics.md) 和 [48 组压力测试](sensitivity12.tsv)，年价 149 美元，现金获客 30 美元，年续订 30.7%，每月工时 20 小时。稳态计工时税前需 497 户，约补 29 户/月。从零每月新增 33 户，第 24 月约净 3,061 美元，累计按月确认收益最低约负 3,940 美元，不代表现金余额。若续订 60% 则分别需 453 户、每月新增 26 户。成本不含前期开发。试用转化假设 10%，基线每月 330 次试用，半数工时用于试用支持，每次平均上限 1.82 分钟。

对前三分别建议招募 10 家自愿商户，至少 3 家下一批主动复用且 2 家实际付费才扩大验证。收集原流程总耗时、导入纠错分钟、核实差额、付款及第二次使用。按渠道单独记录现金投入与人工，不能把社区可访问性当作低获客成本。仅为实验门槛，本次未外联、收款或验证长期留存。
