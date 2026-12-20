# 第十三轮 · 2026-12-19

[155 项总榜及逐项来源](ranking-13.tsv) · [第十二轮快照](ranking-12.tsv) · [本轮队列](next.md) · [检索记录](queries13.tsv) · [应用样本](competitors.tsv) · [评论定位](evidence.tsv) · [620 组情景](scenarios.tsv) · [90 组渠道测算](channels13.tsv)

## 产品决策

保留 OrderCheck 为第一验证项目，增加建筑分包工料单作为对照。最值得查证的低维护机会是商业清洁的合同外加项和餐厅布草签收差额。尚无一项同时证实竞争小、单项产品盈利、按年续费和低获客成本。排名依据买家证据、重复频率、现成替代、渠道及维护成本，优先级由研究者判断。标价是测试输入，非实际成交价。

- **第一，OrderCheck**。[混箱求助](https://www.reddit.com/r/SCREENPRINTING/comments/1bi19d7) 与 [Printavo 当前收货说明](https://support.printavo.com/hc/en-us/articles/46723949309723-4-12-Receiving) 对照，系统已能提示跨单同一商品。只测不接 API 的多客户分货和补发追踪。用 [混箱样品](../assets/MixedPO.html) 对比原系统，导出清洗也计时。若节省有限就停。[创始人披露](https://bruceackerman.substack.com/p/tips-bootstrapping-to-1m-arr-and-beyond-d65a29860a4c) 为历史平台收入。
- **第二，建筑分包**。[项目经理交流](https://www.reddit.com/r/ConstructionManagers/comments/1tr86ya/time_materials_tracking/) 谈到签完工料单后仍须催办批准才能开票。市场有 [Clearstory 账龄分析](https://www.clearstory.build/construction-blog/customer-insights) 和 [Procore 单据导出](https://v2.support.procore.com/product-manuals/tm-tickets-project/tutorials/export-a-tm-ticket-as-a-pdf/)。可导出 PDF 不意味着存在可用表格。仅测能取得共同编号的跨总包周结。若逐张录入或必须逐个解析 PDF 则降级。
- **第三，CutCheck**。[现版导入与标签](https://cutlistevo.com/guide/) 挤压一般清单工具。设计、排版和切完三表一致性仍待验证。旧差评未经当前版本复现。
- **第四，InvoiceCheck**。从第二下调。[MarginEdge 原生调价提醒](https://help.marginedge.com/hc/en-us/articles/218389107-How-do-I-set-up-a-Price-Alert) 和 [InvoiceWatch 跨供应商跟价](https://invoicewatch.app/) 压缩了独立价值。仅测试箱规变化、约定价和实收差额。单一供应商或低频用户不优先。
- **第五，商业清洁**。[清洁行业讨论](https://www.reddit.com/r/cleaningbusiness/comments/1yf5zxb/scope_creep_keeps_coming_up_here_the_writtenscope/) 提到书面范围和加项。[CleanGuru](https://apps.apple.com/us/app/id673270069) 有多年使用自述，未证实连续续订。[CleanCinch](https://cleancinch.com/janitorial-work-order-software) 已连接工单和发票。向仍靠群聊接单的小队测试按地点汇总，确认记录缺失时不自动认定应收。
- **第八，布草买方**。[餐厅经营者讨论](https://www.reddit.com/r/restaurantowners/comments/1bxrktj) 支持逐行复核需求，[UniformProof](https://uniformproof.com/) 为直接相邻产品。优先用现有签收表，保底量、补送和附加费分列。若要逐份解释合同则放弃。**第十一，外卖**。Uber Eats 商家抱怨退款和举证，但 [Otter](https://www.tryotter.com/products/revenue-recapture) 与 [DoorDash 自助争议](https://help.doordash.com/merchants/s/article/How-Do-I-Dispute-Error-Charges?langue=en_US) 已有方案，平台依赖降低优先级。

## 收入和实际门槛

[Procore 2025 年报](https://www.sec.gov/Archives/edgar/data/1611052/000162828026011055/pcor-20251231.htm) 披露全年收入约 13.225 亿美元。该数字覆盖平台。[Raken 第三方估算](https://getlatka.com/companies/rakenapp.com) 为 2025 年约 1,650 万美元，估算方明示没有管理层采访，低信心。两者都不能外推到漏开票功能。上轮 A 级沿用。本轮 A 仅指行业存在财报证据，不等于已经证明新切口有收入。B 包含长期使用自述，C 含邻近场景，D 主要基于产品供给。未发现可验证的细分净利润及获客成本。

[AddWork 商店页](https://apps.apple.com/us/app/addwork/id6740415862) 标示每月 9.99 美元。以连续 12 个月的同额支出折合 119.88 美元测试年费，避免假设新工具可轻易卖到 149 美元。未模拟月付的流失。按 [基准模型](economics.md)，含工时税前每月净 3,000 美元，前一种年价稳态需 678 户，后者需 497 户。第 24 个月达标分别要每月新增 45 或 33 户。按 10% 试用转化，分别需每月 450 或 330 次试用。若每户现金获客上限 30 美元，每次试用最多花 3 美元。月工时 20 小时的一半分配给试用支持，平均分别只够 1.33 或 1.82 分钟。若转化降到 5%，149 美元方案需每月 660 次试用，每次现金上限降到 1.50 美元。没有实测转化或低价流量证据。

## 离线实验

[工料单周结样品](../assets/TicketCheck.html) 使用虚构数据。输入人工确认的批准金额及已开发票行，单号应含项目代号，发票行号唯一。签收、批准、开票、收款分开判断。部分开票分行累加，待批、超额和无法关联的行单列，不互相抵销。示例中两笔各差 500 合计 1,000，超额 20 和无对应单 160 另列。已测重复编号、负数、金额小数；不支持贷项和复杂 CSV。不能作为付款依据。

建议每个试验先找 10 家自愿商户，至少 3 家在下一批复用、2 家实际付费后再扩大。按渠道分别记录有效试用、现金花费、支持分钟、用原工具同样能发现的异常、真实新增价值。论坛仅用于发现和提出实验。未外联、未投放、未收款，不能认定订阅或年度续费。

## 采样边界

上轮指定 20 项均已覆盖。另从设备出租延伸承租方停租核对，从货运附加费延伸装卸费报销，从工程加项延伸保留款。各项买家、集成、替代、获客实验、停止条件和链接见总榜。旧前三重新核查，其余 129 项沿用。工作流有重叠，不能加总成市场规模。

美区 34 个词，1,261 行，Apple ID 去重 1,187 款。关键词选样 39 款含误匹配，例如 Scrap Metal Factory 未用作回收企业证据。美英加澳评论首页去重 1,780 条，501 条与历史重合。近期一二星仅代表样本。Sensor Tower 成功 15 款，24 次 429；AS 累计下载与月收入及 ST 月估均为第三方模型，缺值不是零。Google Trends explore 429，YouTube 搜索 403，未获取趋势和视频评论。主要覆盖英语市场，未推断全球份额。公开库仅保存汇总和引用编号。
