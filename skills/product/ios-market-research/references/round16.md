# 第十六轮 · 2026-12-20

[全榜及逐项原始来源](ranking-16.tsv) · [本轮清单与后续候选](queue16.md) · [上轮快照](ranking-15.tsv) · [成本公式](economics.md) · [逐项情景](scenarios16.tsv) · [价格敏感性](price16.tsv)

## 决策

先测 OrderCheck。新增方向里先测古董摊主跨店月结。没有一个新品同时证实低竞争、独立盈利、长期续订和低获客费。以下为验证优先级，依据付款强度、损失是否可复算、替代品、渠道可达性和单人维护难度作判断。相邻名次无统计显著性。榜单前四不代表四个蓝海。

|总榜|工作流|最强证据与反证|优先试验|
|---|---|---|---|
|1 OrderCheck|印花混箱收货|[创始人](https://bruceackerman.substack.com/p/tips-bootstrapping-to-1m-arr-and-beyond-d65a29860a4c)披露 Printavo 历史 ARR 过百万美元。[混箱讨论](https://www.reddit.com/r/SCREENPRINTING/comments/1bi19d7)与[已支持跨单提示](https://support.printavo.com/hc/en-us/articles/46723949309723-4-12-Receiving)同时成立。|在印花社区试两张表。若准备文件比逐单检查更慢就停止。|
|2 TicketCheck|签单到发票|[Procore 财报](https://investors.procore.com/news/news-details/2026/Procore-Announces-Fourth-Quarter-and-Full-Year-2025-Financial-Results/)只证明平台规模。[现有报表](https://knowledge.clearstory.build/downloadable-reports-in-clearstory)和[账龄](https://knowledge.clearstory.build/how-to-report-on-days-aging-for-your-change-order-requests)压缩空间。|只测跨总包部分开票差额。无关联编号不做集成。|
|3 CutCheck|木工漏件|已有订阅者投诉，未复现。[CutListEvo](https://cutlistevo.com/guide/export)已有导出。|比较设计、排版、实切三表，导出不可用即停。|
|4 古董摊主|多商场租佣与实收|[Quail](https://apps.apple.com/us/app/id1494924515) 美区评论编号 11504370552、10950819315 反映旧版变化。需要复查现版。[月费从 $40 起](https://quailhq.com/faq/)的客户是商场。|只找可取两店报表的摊主。若商场已给净额且无差异，不做。|
|6 流动美发|配方与成本|[Gloss](https://apps.apple.com/us/app/id1212498579) 编号 12350809272 自述多年订阅，13962651863 和 12753598239 提到年付访问问题。并无群体留存率。|验证换机恢复及配方版本。若只能与低价记录工具同价则放弃。|
|12 手作品牌|跨店寄售|[已有独立追踪器](https://apps.apple.com/us/app/consignment-sales-tracker/id6800209010)，不能用商店 POS 月费证明作者愿付。|复用古董月结试验，增加实物盘差。|
|17 房屋布置|转场续租|[Stageforce](https://www.stageforce.com/plansandpricing) 有专业方案。[用户](https://apps.apple.com/us/app/id1239541610)既有崩溃反馈又有更新好评。|通过 [RESA](https://www.realestatestagingassociation.com/content.aspx?page_id=1770) 找多项目团队，仅比较转场漏租。|
|19 PlantLedger|绿植更换核账|[现有替代](https://www.onebiggreen.com/replacements-rotations-and-color-programs)已管轮换，[整套价格](https://www.onebiggreen.com/pricing)不能外推。|只测分点合同包内与超额更换。全包无例外就停止。|

## 收入能证明多少

[竞品表](competitors.tsv) 按 round=16 筛选。[AppStratégie 的 Gloss 估计](https://appstrategie.com/app/1212498579)累计下载约 74,800，月收入 $277–1,700。[Stageforce](https://appstrategie.com/app/1239541610) 约 1,800，月收入 $13–83。[Sensor Tower 对 Quail](https://app.sensortower.com/overview/1494924515?country=US) 仅给月下载低于 5,000、月收入低于 $5,000，无法据此判断是否跨过目标。网页订阅可能漏计。第三方公司级估值包括 [Aryeo](https://master.prd.getlatka.com/companies/aryeo.com) 2023 年 $5.6M 与 [SimpleConsign](https://leadiq.com/c/simpleconsign/5a1dac712300005900a1b508) 年收入 $10M–25M，未经公司核实，可信度低于 7/10，不计作直接收入验证。公司收入、商家增收、软件标价和利润分开。新增工作流均未查到可核实的单功能损益。

## 单人运营约束

按[默认参数](economics.md)，每月运营 20 小时按 $30 计，年留存 30.7%，获客 $30，每户每月服务 $1，目标税前净 $3,000。见[逐价复算](price16.tsv)。年价 $149 需稳定 497 户，$119 需 686 户，$99.99 需 903 户。从零到第 24 月分别每月新增 33、46、61 户。若获客升至 $60，古董方向升至 1,009 户。年价是假设。

[美区页面记录](prices16.tsv)中 Nailog 年 $17.99、TintLog 年 $24.99、TintBook 年 $29.99 均无法按默认参数覆盖持续成本。若 TintLog 等价产品获客仅 $3、每月服务 $0.10，仍需 2,582 户。FairPulse 年 $39.99 在默认参数下贡献近零。Gloss Pro 年 $349.99 是标价，未证明成交结构。无明确周期的商品不当作年价。

古董月结若试用转付费 10%，每月要 460 次试用，允许的单次试用现金成本 $3。每月 600 分钟支持全用于试用也只有约 78 秒一次，必须能自助导表。以上均为假设，不是被动收入承诺。渠道实际成本、市场容量和留存均缺实测。

## 最便宜的淘汰实验

在有授权后分别向印花店和多店摊主提供免费脱敏模板，每组目标 10 家。先用虚构样表，比较现有流程和导表总分钟。摊位按店、账期和流水号核对，已扣折扣不重复扣，租金跨期不重复扣，缺结算基数留空。少到账与少库存分开。先做本地文件预览，若客户主要在电脑处理且手机没有现场价值，淘汰 iOS 方案。每组至少 3 家下期复用、2 家真实付费再考虑开发。记录全部招募时间、现金支出、退款和下一周期续用。这些是拟定门槛，未接触客户。

## 覆盖与可复核性

[检索词](queries16.tsv) 美区 38 组，1,422 行、1,237 个不同应用，另查两个 ID。选 41 款含邻近应用，美英加澳 RSS 最新页共 776 个不同评论编号，与历史重合 297 个。低星仅指样本一二星。Gloss 29/62、Quail 4/16、Stageforce 3/6。小样本及老版本不代表全体。重点[评论编号](evidence.tsv)可核，动态页面会滚动。Sensor Tower 取到 15 组，另 26 次 HTTP 429。Trends 返回 429，YouTube 搜索 403，无趋势和视频评论结论。英语市场偏重，不能外推全球。

旧榜 199 项，重查旧前三和绿植，其余沿用。上轮库中 next 记录的是已查清单，本轮按制服至手作寄售的 20 项工作流组织，另增作者书店寄售、Faire 回款和球星卡寄拍。逐条见总榜 sourceRound=16，对应客户、痛点、替代、渠道、停止条件和三个链接。A 为行业公司收入披露，B 为付费或长期使用自述，C 含相邻反馈或真实业务流程，D 主要为供应线索。未实测获客、续费与盈利判断信心均低于 7/10。
