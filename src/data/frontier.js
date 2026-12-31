// 双高雷达 · 前沿技术展示版 — 内容数据（截至 2026-12-01，人工整理）
// 准确性规则：
// - 只写公开资料里能查到的事实；每条都写依据来源与版本。
// - 试验结果数字必须标试验名和来源；不确定的写“在研中，尚未公布关键结果”，不编数字。
// - 临床试验编号只写已核实的（BaxHTN NCT06034743、CLEAR Outcomes NCT02993406、
//   Lp(a)HORIZON NCT04023552、CORALreef Lipids NCT05952856、CORALreef HeFH NCT05952869、
//   CORALreef Outcomes NCT06008756、ORION-4 NCT03705234、TYDAL-TIMI 78 NCT07028749、
//   VESALIUS-CV NCT03872401、CORE NCT05079919、CORE2 NCT05552326、FigHTN NCT05432167、
//   BaxDuo-Arctic NCT06268873、BaxDuo-Pacific NCT06742723），其余只写试验名 + 公开来源，不写不确定的 NCT 号。
// - 本站不收录任何个人健康数据。

export const DATA_AS_OF = '2026-12-31';
export const DATA_CALIBER =
  '本站收录为人工整理的公开情报（截至 2026-12-01），不是全球试验数据库的全量统计；' +
  '数字均为已发表试验或企业公告披露的结果，详见各条目来源。';

export const SOURCES = [
  { name: 'ClinicalTrials.gov', note: '临床试验登记与结果登记', url: 'https://clinicaltrials.gov' },
  { name: 'PubMed', note: '医学文献（NEJM / JAMA / Lancet 等）', url: 'https://pubmed.ncbi.nlm.nih.gov' },
  { name: '美国 FDA / 欧洲 EMA', note: '药品与器械审批动态', url: 'https://www.fda.gov', extraUrls: [{ label: 'EMA', url: 'https://www.ema.europa.eu/en/homepage' }] },
  { name: '中国国家药品监督管理局（NMPA）', note: '国内上市与审评动态' },
  { name: '企业公告（阿斯利康、Alnylam、Amgen、诺华、Esperion 等）', note: '试验结果与研发进展' },
  { name: 'AHA / ESC / ACC 学术会议', note: '最新试验结果发布', url: 'https://www.heart.org', extraUrls: [{ label: 'ESC', url: 'https://www.escardio.org' }, { label: 'ACC', url: 'https://www.acc.org' }] },
  { name: '《中国高血压防治指南（2024 年修订版）》', note: '降压治疗方案与目标值', url: 'https://pubmed.ncbi.nlm.nih.gov/?term=%E4%B8%AD%E5%9B%BD%E9%AB%98%E8%A1%80%E5%8E%8B%E9%98%B2%E6%B2%BB%E6%8C%87%E5%8D%97+2024' },
  { name: '《中国血脂管理指南（2023 年）》', note: '降脂治疗方案与 LDL-C 分层目标', url: 'https://pubmed.ncbi.nlm.nih.gov/?term=%E4%B8%AD%E5%9B%BD%E8%A1%80%E8%84%82%E7%AE%A1%E7%90%86%E6%8C%87%E5%8D%97+2023' },
];

// ---------------- 药物 / 技术资料库（26 条） ----------------
// stage: 已上市 | III期完成 | III期进行中 | II期 | 早期在研
// tech: 小分子 | 单克隆抗体 | siRNA | 反义寡核苷酸 | 口服小分子 | 器械 | 疫苗 | 基因编辑
// category: 降压 | 降脂 | Lp(a) | 难治性高血压
export const DRUGS = [
  {
    id: 'd1', name: '阿托伐他汀', nameEn: 'Atorvastatin', target: 'HMG-CoA 还原酶',
    tech: '小分子', stage: '已上市', category: '降脂',
    mechanism: '抑制肝脏胆固醇合成关键酶 HMG-CoA 还原酶，上调肝细胞 LDL 受体，加速 LDL-C 清除。',
    indication: '高胆固醇血症、动脉粥样硬化性心血管疾病的一级与二级预防。',
    endpoint: '高强度剂量 LDL-C 降幅 ≥ 50%（指南分层）；中等强度 30%–49%。',
    source: '《中国血脂管理指南（2023 年）》及药品说明书',
    image: 'https://upload.wikimedia.org/wikipedia/commons/5/5f/Atorvastatin2D.svg',
    imageCaption: '化学结构式',
    imageCredit: 'Wikimedia Commons',
    sourceLinks: [
      { label: '中国血脂管理指南（2023年）· PubMed检索', url: 'https://pubmed.ncbi.nlm.nih.gov/?term=%E4%B8%AD%E5%9B%BD%E8%A1%80%E8%84%82%E7%AE%A1%E7%90%86%E6%8C%87%E5%8D%97+2023' },
    ],
  },
  {
    id: 'd2', name: '瑞舒伐他汀', nameEn: 'Rosuvastatin', target: 'HMG-CoA 还原酶',
    tech: '小分子', stage: '已上市', category: '降脂',
    mechanism: '与阿托伐他汀同类机制，强效他汀，半衰期较长。',
    indication: '高胆固醇血症、心血管疾病预防。',
    endpoint: '高强度剂量 LDL-C 降幅 ≥ 50%（指南分层）。',
    source: '《中国血脂管理指南（2023 年）》及药品说明书',
    image: 'https://upload.wikimedia.org/wikipedia/commons/7/79/Rosuvastatin-Formula_V3.svg',
    imageCaption: '化学结构式',
    imageCredit: 'Wikimedia Commons',
    sourceLinks: [
      { label: '中国血脂管理指南（2023年）· PubMed检索', url: 'https://pubmed.ncbi.nlm.nih.gov/?term=%E4%B8%AD%E5%9B%BD%E8%A1%80%E8%84%82%E7%AE%A1%E7%90%86%E6%8C%87%E5%8D%97+2023' },
    ],
  },
  {
    id: 'd3', name: '依折麦布', nameEn: 'Ezetimibe', target: 'NPC1L1（胆固醇吸收）',
    tech: '小分子', stage: '已上市', category: '降脂',
    mechanism: '抑制小肠 NPC1L1 蛋白，减少胆固醇吸收，常与他汀联用。',
    indication: '原发性高胆固醇血症，单用或与他汀联用。',
    endpoint: '单药 LDL-C 降幅约 18%–25%；IMPROVE-IT 试验：联合他汀，主要心血管事件 HR 0.936。',
    source: 'IMPROVE-IT 试验（NEJM 2015）；《中国血脂管理指南（2023 年）》',
    image: 'https://upload.wikimedia.org/wikipedia/commons/8/84/Ezetimibe_structure.svg',
    imageCaption: '化学结构式',
    imageCredit: 'Wikimedia Commons',
    sourceLinks: [
      { label: 'IMPROVE-IT（NEJM 2015）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/26039521/' },
    ],
  },
  {
    id: 'd4', name: '依洛尤单抗', nameEn: 'Evolocumab', target: 'PCSK9',
    tech: '单克隆抗体', stage: '已上市', category: '降脂',
    mechanism: '单克隆抗体结合 PCSK9，阻止其降解 LDL 受体，肝细胞 LDL 受体增多，LDL-C 清除加快。',
    indication: '家族性高胆固醇血症、已确诊动脉粥样硬化性心血管疾病且 LDL-C 未达标者；2026-10-09 起 FDA 适应证扩大至无心梗/卒中史但风险增加的成人一级预防。',
    endpoint: 'LDL-C 降幅约 59%；FOURIER 试验：主要心血管事件 HR 0.85；VESALIUS-CV 试验（12,257 名无心梗/卒中史高危患者）：三组分 MACE HR 0.75，四组分 MACE HR 0.81。AHA 2026 年会预设分析：慢性肾病亚组（2,140 人）三组分 MACE HR 0.61，首次卒中风险降低 24%。',
    source: 'FOURIER 试验（NEJM 2017）；VESALIUS-CV 试验（NEJM 2026）；FDA 补充批准函（2026-10-09）；AHA 2026 年会预设分析（摘要 14174、MDP0854）；药品说明书',
    image: 'https://upload.wikimedia.org/wikipedia/commons/1/18/Antibody_IgG1_structure.png',
    imageCaption: '单克隆抗体（IgG1）结构示意（非本产品实物）',
    imageCredit: 'Wikimedia Commons',
    sourceLinks: [
      { label: 'FOURIER（NEJM 2017）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/28304224/' },
      { label: 'VESALIUS-CV（NEJM 2026）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/41211925/' },
      { label: 'FDA 补充批准函（2026-10-09）', url: 'https://www.accessdata.fda.gov/drugsatfda_docs/appletter/2026/125522Orig1s047ltr.pdf' },
    ],
  },
  {
    id: 'd5', name: '阿利西尤单抗', nameEn: 'Alirocumab', target: 'PCSK9',
    tech: '单克隆抗体', stage: '已上市', category: '降脂',
    mechanism: '与依洛尤单抗同类机制，抑制 PCSK9。',
    indication: '急性冠脉综合征后、家族性高胆固醇血症等 LDL-C 未达标者。',
    endpoint: 'LDL-C 降幅约 55%–60%；ODYSSEY OUTCOMES 试验：主要心血管事件 HR 0.85。',
    source: 'ODYSSEY OUTCOMES 试验（NEJM 2018）；药品说明书',
    image: 'https://upload.wikimedia.org/wikipedia/commons/1/18/Antibody_IgG1_structure.png',
    imageCaption: '单克隆抗体（IgG1）结构示意（非本产品实物）',
    imageCredit: 'Wikimedia Commons',
    sourceLinks: [
      { label: 'ODYSSEY OUTCOMES（NEJM 2018）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/30403574/' },
    ],
  },
  {
    id: 'd6', name: '英克司兰', nameEn: 'Inclisiran', target: 'PCSK9',
    tech: 'siRNA', stage: '已上市', category: '降脂',
    mechanism: '小干扰 RNA，沉默肝脏 PCSK9 的 mRNA，减少 PCSK9 合成；维持期约半年注射一次。',
    indication: '原发性高胆固醇血症、混合型血脂异常、家族性高胆固醇血症。',
    endpoint: 'ORION-10/11 试验：LDL-C 降幅约 50%；心血管结局试验 ORION-4（16,000 余人）2026-11-23 公布 topline 结果：达到主要终点，MACE 风险统计学显著且有临床意义地降低（具体数值未披露），完整数据计划 2027 年上半年发表。',
    source: 'ORION-10/11 试验（NEJM 2020）；ORION-4 topline 结果（诺华公告 2026-11-23）；药品说明书',
    image: 'https://upload.wikimedia.org/wikipedia/commons/7/77/Leqvio.jpg',
    imageCaption: 'Leqvio（英克司兰）产品包装实物图',
    imageCredit: 'Wikimedia Commons',
    sourceLinks: [
      { label: 'ORION-10/11（NEJM 2020）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/32187462/' },
      { label: 'ORION-4 topline 结果 · 诺华公告（2026-11-23）', url: 'https://www.globenewswire.com/news-release/2026/11/23/3408011/0/en/twice-yearly-leqvio-inclisiran-reduced-cardiovascular-event-risk-in-first-outcomes-study-of-an-sirna-therapy-in-ascvd.html' },
      { label: 'ClinicalTrials.gov NCT03705234', url: 'https://clinicaltrials.gov/study/NCT03705234' },
    ],
  },
  {
    id: 'd27', name: 'Enlicitide', nameEn: 'Enlicitide（Lipfendra）', target: 'PCSK9',
    tech: '口服小分子', stage: '已上市', category: '降脂',
    mechanism: '新型大环肽，口服后结合 PCSK9，阻止其与 LDL 受体结合，增加肝细胞表面 LDL 受体数量，加速 LDL-C 清除；每日一次口服，空腹服用、服药后 30 分钟内禁食。',
    indication: '成人高胆固醇血症（含杂合子家族性高胆固醇血症），作为饮食与运动的辅助治疗（美国 FDA 2026-07 批准）；欧盟 CHMP 2026-12-10 给出积极意见，建议批准用于原发性高胆固醇血症或混合型血脂异常成人，欧洲委员会最终决定预计在未来两个月内作出。',
    endpoint: 'CORALreef Lipids III期：24 周 LDL-C 较基线下降 57.1%，安慰剂校正降幅 55.8 个百分点（约 56%）；CORALreef HeFH：安慰剂校正降幅约 59%；CORALreef Extension 延长研究（2,774 人，AHA 2026）：LDL-C 降幅持续至 104 周，延长研究第 8 周较原试验基线 -57.5%，因不良事件停药率 1.6%；PREVENT 风险分层分析显示无心血管病史人群各风险组 24 周安慰剂校正降幅 57%–63%。CORALreef Combination III期（996 名未治疗高胆固醇血症成人，2026-12-16 顶线结果）：enlicitide 20 mg 联合瑞舒伐他汀 40 / 20 / 10 / 5 mg 第 8 周 LDL-C 降幅均优于安慰剂及任一单药，达主要终点与全部关键次要终点，无新的安全性信号；具体降幅数值尚未披露，默沙东计划评估两药固定剂量复方。心血管结局试验 CORALreef Outcomes（14,500 余人）进行中，尚未公布关键结果。',
    source: 'CORALreef Lipids 试验（NEJM 2026），ClinicalTrials.gov NCT05952856；AHA 2026 年会摘要（CORALreef Extension，NCT06492291）；FDA 批准公告（2026-07）；EMA CHMP 积极意见（2026-12-10）；默沙东 CORALreef Combination 顶线结果公告（2026-12-16，NCT07216482）',
    image: 'https://upload.wikimedia.org/wikipedia/commons/1/18/Enlicitide_decanoate.svg',
    imageCaption: '化学结构式（Enlicitide decanoate）',
    imageCredit: 'Wikimedia Commons',
    sourceLinks: [
      { label: 'FDA 批准公告（2026-07）', url: 'https://www.fda.gov/news-events/press-announcements/fda-approves-first-oral-pcsk9-inhibitor-lower-ldl-cholesterol-adults-high-cholesterol' },
      { label: 'CORALreef Lipids（NEJM 2026）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/41879224/' },
      { label: 'ClinicalTrials.gov NCT05952856', url: 'https://clinicaltrials.gov/study/NCT05952856' },
      { label: 'CORALreef Extension（AHA 2026 摘要）· AJMC 报道', url: 'https://www.ajmc.com/view/enlicitide-ldl-c-lowering-holds-across-risk-levels-up-to-2-years' },
      { label: 'ClinicalTrials.gov NCT06492291', url: 'https://clinicaltrials.gov/study/NCT06492291' },
      { label: 'EMA Lipfendra 药物页（CHMP 积极意见 2026-12-10）', url: 'https://www.ema.europa.eu/en/medicines/human/EPAR/lipfendra' },
      { label: '默沙东 CORALreef Combination 公告（2026-12-16）', url: 'https://www.merck.com/news/mercks-lipfendra-enlicitide-coadministered-with-rosuvastatin-met-all-primary-and-key-secondary-endpoints-in-phase-3-coralreef-combination-study-in-adults-with-hypercholesterolemia/' },
      { label: 'ClinicalTrials.gov NCT07216482', url: 'https://clinicaltrials.gov/study/NCT07216482' },
    ],
  },
  {
    id: 'd28', name: 'MAR001', nameEn: 'MAR001', target: 'ANGPTL4',
    tech: '单克隆抗体', stage: 'II期', category: '降脂',
    mechanism: '单克隆抗体抑制血管生成素样蛋白 4（ANGPTL4），解除其对脂蛋白脂肪酶的抑制，加速富含甘油三酯脂蛋白的清除。',
    indication: '高甘油三酯血症（在研适应症）；重度高甘油三酯血症的 IIb 期 Part B 正在入组。',
    endpoint: 'TYDAL-TIMI 78 Part A IIb 期（235 人）：12 周时空腹甘油三酯安慰剂校正降幅 -39.1 / -40.5 / -45.3 个百分点（300 / 450 / 900 mg，每 4 周皮下注射，P<0.001）；基线 ≥300 mg/dL 亚组降幅最高 57.2%，基线 ≥500 mg/dL 组较基线降幅最高 72.2%；未见 HbA1c 恶化、无胰腺炎病例；效果持续至 24 周。',
    source: 'TYDAL-TIMI 78 Part A（NEJM 2026），ClinicalTrials.gov NCT07028749；AHA 2026 年会 late-breaker',
    image: 'https://upload.wikimedia.org/wikipedia/commons/1/18/Antibody_IgG1_structure.png',
    imageCaption: '单克隆抗体（IgG1）结构示意（非本产品实物）',
    imageCredit: 'Wikimedia Commons',
    sourceLinks: [
      { label: 'TYDAL-TIMI 78（NEJM 2026）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/43002172/' },
      { label: 'TYDAL-TIMI 78（NEJM 2026）· NEJM', url: 'https://www.nejm.org/doi/abs/10.1056/NEJMoa2612463' },
      { label: 'ClinicalTrials.gov NCT07028749', url: 'https://clinicaltrials.gov/study/NCT07028749' },
      { label: 'ACC 会议报道（AHA 2026）', url: 'https://www.acc.org/latest-in-cardiology/articles/2026/11/06/14/37/mon-9am-tydal-timi-aha-2026' },
    ],
  },
  {
    id: 'd7', name: '贝派地酸', nameEn: 'Bempedoic acid', target: 'ATP 柠檬酸裂解酶（ACL）',
    tech: '小分子', stage: '已上市', category: '降脂',
    mechanism: '抑制肝脏 ATP 柠檬酸裂解酶，减少胆固醇合成；仅在肝脏活化，肌肉组织不活化。',
    indication: '他汀不耐受或他汀治疗后 LDL-C 仍未达标者。',
    endpoint: 'CLEAR Outcomes 试验：6 个月 LDL-C 降幅约 21%，四组分 MACE HR 0.87（11.7% vs 13.3%）。',
    source: 'CLEAR Outcomes 试验（NEJM 2023），ClinicalTrials.gov NCT02993406',
    image: 'https://upload.wikimedia.org/wikipedia/commons/5/51/Bempedoic_acid.svg',
    imageCaption: '化学结构式',
    imageCredit: 'Wikimedia Commons',
    sourceLinks: [
      { label: 'CLEAR Outcomes（NEJM 2023）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/36876740/' },
      { label: 'ClinicalTrials.gov NCT02993406', url: 'https://clinicaltrials.gov/study/NCT02993406' },
    ],
  },
  {
    id: 'd8', name: '依维那库单抗', nameEn: 'Evinacumab', target: 'ANGPTL3',
    tech: '单克隆抗体', stage: '已上市', category: '降脂',
    mechanism: '单克隆抗体抑制 ANGPTL3，解除对脂蛋白脂肪酶和内皮脂肪酶的抑制，加速脂质清除，不依赖 LDL 受体。',
    indication: '纯合子家族性高胆固醇血症（HoFH）。',
    endpoint: 'ELIPSE 试验：HoFH 患者 LDL-C 降幅约 49%。',
    source: 'ELIPSE 试验（NEJM 2020）；药品说明书',
    image: 'https://upload.wikimedia.org/wikipedia/commons/1/18/Antibody_IgG1_structure.png',
    imageCaption: '单克隆抗体（IgG1）结构示意（非本产品实物）',
    imageCredit: 'Wikimedia Commons',
    sourceLinks: [
      { label: 'ELIPSE（NEJM 2020）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/32813947/' },
    ],
  },
  {
    id: 'd29', name: '芮弗西拜单抗', nameEn: 'Rivocibart（SHR-1918）', target: 'ANGPTL3',
    tech: '单克隆抗体', stage: '已上市', category: '降脂',
    mechanism: '单克隆抗体抑制 ANGPTL3，解除对脂蛋白脂肪酶和内皮脂肪酶的抑制，加速脂质清除，不依赖 LDL 受体；每 4 周一次 600 mg 皮下注射。',
    indication: '纯合子家族性高胆固醇血症（HoFH）：与低脂饮食和其他降脂药物合用，治疗成人和 12 岁及以上青少年，降低 LDL-C；中国 NMPA 于 2026 年 11 月 12 日通过优先审评程序批准（商品名艾轻达），为国内首个自主研发获批的 ANGPTL3 单抗。',
    endpoint: 'SHR-1918-301 III期（54 例 HoFH 患者）：12 周时 LDL-C 较基线下降 58.8%，安慰剂组上升 5.5%，组间差异 -64.2 个百分点（P<0.0001）；83.3% 的用药患者 LDL-C 降幅 ≥50%。甘油三酯下降 54.2%，ApoB 下降 49.0%。',
    source: '恒瑞医药港交所公告（2026-11-12）；NMPA 批准公告（2026-11-12）；ClinicalTrials.gov NCT06723652',
    sourceLinks: [
      { label: '恒瑞医药公告（2026-11-12）· 港交所', url: 'https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1112/2026111200628.pdf' },
      { label: 'NMPA 批准公告（2026-11-12）', url: 'https://www.nmpa.gov.cn/zhuanti/cxylqx/cxypxx/20261112141638109.html' },
      { label: 'ClinicalTrials.gov NCT06723652', url: 'https://clinicaltrials.gov/study/NCT06723652' },
    ],
  },
  {
    id: 'd30', name: 'Vicadrostat', nameEn: 'Vicadrostat（BI 690517）', target: '醛固酮合成酶 CYP11B2',
    tech: '小分子', stage: 'III期进行中', category: '难治性高血压',
    mechanism: '醛固酮合成酶抑制剂，与 baxdrostat、lorundrostat 同类机制，抑制 CYP11B2 减少醛固酮生成；与 SGLT2 抑制剂恩格列净联用开发。',
    indication: '慢性肾病、心力衰竭及高血压合并心血管疾病（在研适应症）；EASi 项目其余三项 III 期试验（EASi-HF Preserved、EASi-HF-Reduced、EASi-PROTKT）正在进行中。',
    endpoint: 'II期研究中联用恩格列净使尿白蛋白下降约 40%；III期 EASi-KIDNEY 试验（慢性肾病）因独立数据监察委员会评估后认为主要复合终点无显著获益预期，于 2026-09-15 提前终止，未发现新的安全性信号；其余三项 EASi 试验继续进行，尚未公布关键结果。',
    source: 'Boehringer Ingelheim 公告（2026-09-15）；ClinicalTrials.gov NCT06531824',
    sourceLinks: [
      { label: 'Boehringer Ingelheim 公告（2026-09-15）', url: 'https://www.boehringer-ingelheim.com/human-health/boehringer-provides-update-easi-kidney-trial' },
      { label: 'ClinicalTrials.gov NCT06531824', url: 'https://clinicaltrials.gov/study/NCT06531824' },
    ],
  },
  {
    id: 'd9', name: 'Pelacarsen', nameEn: 'Pelacarsen（TQJ230）', target: 'apo(a) / LPA mRNA',
    tech: '反义寡核苷酸', stage: 'III期完成', category: 'Lp(a)',
    mechanism: 'GalNAc 偶联反义寡核苷酸，降解肝脏 apo(a) 的 mRNA，减少 Lp(a) 生成。',
    indication: '已确诊心血管疾病且 Lp(a) 升高的患者（探索性适应症）。',
    endpoint: 'II期 Lp(a) 降幅最高约 80%；III期 Lp(a)HORIZON 试验主要心血管终点未达到（HR 1.02，12.3% vs 12.1%），开发项目已终止。诺华随后终止其余四项 III 期研究：ADD-VANTAGE（英克司兰背景治疗，246 人，NCT06813911）、HORIZON 开放标签延长（4,309 人，NCT07517263）、滚动延长项目（322 人，NCT06875973）与血浆分离置换开放标签延长（41 人，NCT05900141），登记终止原因均为 HORIZON 未达主要终点。',
    source: 'Lp(a)HORIZON 试验，2026-11-07 AHA 大会公布并发表于 NEJM；ClinicalTrials.gov NCT04023552、NCT06813911、NCT07517263、NCT06875973、NCT05900141',
    image: 'https://upload.wikimedia.org/wikipedia/commons/8/8d/Antisense_DNA_oligonucleotide.svg',
    imageCaption: '反义寡核苷酸作用机制示意（非本产品实物）',
    imageCredit: 'Wikimedia Commons',
    sourceLinks: [
      { label: 'Lp(a)HORIZON（NEJM 2026）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/43001734/' },
      { label: 'ClinicalTrials.gov NCT04023552', url: 'https://clinicaltrials.gov/study/NCT04023552' },
      { label: 'ClinicalTrials.gov NCT06813911（ADD-VANTAGE，已终止）', url: 'https://clinicaltrials.gov/study/NCT06813911' },
      { label: 'ClinicalTrials.gov NCT07517263（HORIZON 延长，已终止）', url: 'https://clinicaltrials.gov/study/NCT07517263' },
    ],
  },
  {
    id: 'd10', name: 'Olpasiran', nameEn: 'Olpasiran（AMG 890）', target: 'LPA mRNA',
    tech: 'siRNA', stage: 'III期进行中', category: 'Lp(a)',
    mechanism: 'GalNAc 偶联 siRNA，沉默肝脏 LPA 基因表达，抑制 apo(a) 合成。',
    indication: '已确诊动脉粥样硬化性心血管疾病且 Lp(a) 升高的患者（在研适应症）。',
    endpoint: 'OCEAN(a)-DOSE 试验：高剂量组 Lp(a) 降幅超过 95%（225 mg 组安慰剂校正约 -97% 至 -101%）；心血管结局试验 OCEAN(a)-Outcomes 进行中，尚未公布关键结果。',
    source: 'OCEAN(a)-DOSE 试验（NEJM 2023）',
    image: 'https://upload.wikimedia.org/wikipedia/commons/6/6d/SiRNA_and_RNAI_english.png',
    imageCaption: 'siRNA 结构与 RNA 干扰机制示意（非本产品实物）',
    imageCredit: 'Wikimedia Commons',
    sourceLinks: [
      { label: 'OCEAN(a)-DOSE · PubMed检索', url: 'https://pubmed.ncbi.nlm.nih.gov/?term=OCEAN%28a%29-DOSE+olpasiran' },
    ],
  },
  {
    id: 'd11', name: 'Lepodisiran', nameEn: 'Lepodisiran（LY3819469）', target: 'LPA mRNA',
    tech: 'siRNA', stage: 'III期进行中', category: 'Lp(a)',
    mechanism: 'siRNA 沉默肝脏 LPA 表达，长效抑制 Lp(a) 生成。',
    indication: '动脉粥样硬化性心血管疾病或高危且 Lp(a) 升高的患者（在研适应症）。',
    endpoint: 'II期 Lp(a) 降幅约 94%，一次给药后效果持续 12 个月以上；III期 ACCLAIM-Lp(a) 结局试验进行中，尚未公布关键结果。',
    source: 'II期试验数据（NEJM 2024）；ACCLAIM-Lp(a) 试验登记',
    image: 'https://upload.wikimedia.org/wikipedia/commons/6/6d/SiRNA_and_RNAI_english.png',
    imageCaption: 'siRNA 结构与 RNA 干扰机制示意（非本产品实物）',
    imageCredit: 'Wikimedia Commons',
    sourceLinks: [
      { label: 'Lepodisiran II期 · PubMed检索', url: 'https://pubmed.ncbi.nlm.nih.gov/?term=Lepodisiran+Long-Duration+Small+Interfering+RNA' },
    ],
  },
  {
    id: 'd12', name: 'Zerlasiran', nameEn: 'Zerlasiran', target: 'LPA mRNA',
    tech: 'siRNA', stage: 'II期', category: 'Lp(a)',
    mechanism: 'siRNA 沉默肝脏 LPA 表达。',
    indication: 'Lp(a) 升高的患者（在研适应症）。',
    endpoint: 'II期 Lp(a) 降幅约 96%（最高剂量组）；在研中，尚未公布关键结果。',
    source: 'II期试验数据；综述文献（Curr Atheroscler Rep 2026）',
    image: 'https://upload.wikimedia.org/wikipedia/commons/6/6d/SiRNA_and_RNAI_english.png',
    imageCaption: 'siRNA 结构与 RNA 干扰机制示意（非本产品实物）',
    imageCredit: 'Wikimedia Commons',
    sourceLinks: [
      { label: 'Zerlasiran II期（JAMA 2024）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/39556769/' },
    ],
  },
  {
    id: 'd13', name: 'Muvalaplin', nameEn: 'Muvalaplin（LY3473329）', target: 'apo(a)–ApoB 结合',
    tech: '口服小分子', stage: 'II期完成', category: 'Lp(a)',
    mechanism: '首个口服小分子 Lp(a) 抑制剂，干扰 apo(a) 与 ApoB 的结合，阻止 Lp(a) 颗粒形成。',
    indication: 'Lp(a) 升高的患者（在研适应症）。',
    endpoint: 'II期 KRAKEN 试验：完整 Lp(a) 降幅最高约 86%；III期 MOVE-Lp(a) 结局试验进行中，尚未公布关键结果。',
    source: 'KRAKEN II期试验数据；综述文献（Curr Atheroscler Rep 2026）',
    image: 'https://upload.wikimedia.org/wikipedia/commons/6/6c/Muvalaplin.svg',
    imageCaption: '化学结构式',
    imageCredit: 'Wikimedia Commons',
    sourceLinks: [
      { label: 'KRAKEN（JAMA 2025）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/39556768/' },
    ],
  },
  {
    id: 'd14', name: 'Obicetrapib', nameEn: 'Obicetrapib', target: 'CETP（胆固醇酯转移蛋白）',
    tech: '小分子', stage: '已上市', category: '降脂',
    mechanism: '抑制 CETP，减少 HDL 向 LDL 的胆固醇转移，从而降低 LDL-C。',
    indication: '原发性高胆固醇血症或混合型血脂异常成人患者，联用低脂饮食，作为他汀等现有降脂治疗的补充；复方制剂用于经依折麦布加最大耐受剂量他汀仍未达标者。',
    endpoint: 'BROOKLYN / BROADWAY III期试验：LDL-C 降幅约 40%；两项 52 周试验中安慰剂校正降幅分别为 36% 与 33%。欧盟委员会 2026-09-21 批准单药（Ubeslo）与依折麦布复方（Evlarco）上市，为全球首批；英国 MHRA 2026-11-26 批准上市。心血管结局试验 PREVAIL 进行中，尚未公布关键结果。',
    source: '欧盟委员会批准公告（2026-09-21）；英国 MHRA 批准公告（2026-11-26）；BROOKLYN / BROADWAY 试验数据',
    image: 'https://upload.wikimedia.org/wikipedia/commons/9/95/Obicetrapib.svg',
    imageCaption: '化学结构式',
    imageCredit: 'Wikimedia Commons',
    sourceLinks: [
      { label: '欧盟委员会批准公告（2026-09-21）· GlobeNewswire', url: 'https://www.prnewswire.com/news-releases/menarini-group-and-newamsterdam-pharma-receive-european-commission-approval-for-ubeslo-obicetrapib-monotherapy-and-evlarco-obicetrapib-plus-ezetimibe-fixed-dose-combination-302884871.html' },
      { label: '英国 MHRA 批准公告（2026-11-26）· GOV.UK', url: 'https://www.gov.uk/government/news/mhra-authorises-obicetrapib-and-ezetimibe-for-adults-with-high-cholesterol-when-current-treatments-are-insufficient' },
      { label: 'BROOKLYN（Nat Med 2026）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/41760952/' },
    ],
  },
  {
    id: 'd15', name: 'VERVE-101', nameEn: 'VERVE-101', target: 'PCSK9（基因）',
    tech: '基因编辑', stage: '早期在研', category: '降脂',
    mechanism: '体内碱基编辑技术，一次给药永久性失活肝脏 PCSK9 基因。',
    indication: '家族性高胆固醇血症（探索性适应症）。',
    endpoint: 'I期 Heart-1 试验（10 人）：最高剂量组 PCSK9 降幅最高 84%、LDL-C 降幅最高 55%；一名受试者出现治疗相关的转氨酶升高与血小板减少后停止入组，研发重心已转向下一代产品 VERVE-102。',
    source: 'Heart-1 试验登记；VERVE-102 综述（Expert Opin Drug Metab Toxicol 2026）',
    image: 'https://upload.wikimedia.org/wikipedia/commons/1/1e/DsDNA_break_repair_and_CRISPR-based_genome_editing.svg',
    imageCaption: '基因编辑（CRISPR）机制示意（非本产品实物）',
    imageCredit: 'Wikimedia Commons',
    sourceLinks: [
      { label: 'VERVE-102 综述（Expert Opin Drug Metab Toxicol 2026）', url: 'https://www.tandfonline.com/doi/full/10.1080/13543784.2026.2766497' },
      { label: 'VERVE-101 · ClinicalTrials.gov检索', url: 'https://clinicaltrials.gov/search?term=VERVE-101' },
    ],
  },
  {
    id: 'd16', name: '氨氯地平', nameEn: 'Amlodipine', target: 'L 型钙通道',
    tech: '小分子', stage: '已上市', category: '降压',
    mechanism: '钙通道阻滞剂（CCB，地平类），扩张外周动脉，降低外周阻力。',
    indication: '高血压、心绞痛；老年单纯收缩期高血压、盐敏感人群常优先选用。',
    endpoint: '单药平均降收缩压约 10 mmHg（荟萃分析，不同剂量与人群有差异）。',
    source: '《中国高血压防治指南（2024 年修订版）》；荟萃分析',
    image: 'https://upload.wikimedia.org/wikipedia/commons/1/1d/Amlodipine.svg',
    imageCaption: '化学结构式',
    imageCredit: 'Wikimedia Commons',
    sourceLinks: [
      { label: '中国高血压防治指南（2024年）· PubMed检索', url: 'https://pubmed.ncbi.nlm.nih.gov/?term=%E4%B8%AD%E5%9B%BD%E9%AB%98%E8%A1%80%E5%8E%8B%E9%98%B2%E6%B2%BB%E6%8C%87%E5%8D%97+2024' },
    ],
  },
  {
    id: 'd17', name: '缬沙坦 / 氯沙坦', nameEn: 'Valsartan / Losartan', target: '血管紧张素 II AT1 受体',
    tech: '小分子', stage: '已上市', category: '降压',
    mechanism: '血管紧张素受体拮抗剂（ARB，沙坦类），阻断血管紧张素 II 的缩血管与促醛固酮作用。',
    indication: '高血压，合并糖尿病、蛋白尿、左室肥厚时常优先选用。',
    endpoint: '单药平均降收缩压约 10 mmHg（荟萃分析）；肾脏保护证据来自多项随机对照试验。',
    source: '《中国高血压防治指南（2024 年修订版）》',
    image: 'https://upload.wikimedia.org/wikipedia/commons/f/f7/Valsartan_v.02.svg',
    imageCaption: '化学结构式（缬沙坦；本条目同时包含氯沙坦）',
    imageCredit: 'Wikimedia Commons',
    sourceLinks: [
      { label: '中国高血压防治指南（2024年）· PubMed检索', url: 'https://pubmed.ncbi.nlm.nih.gov/?term=%E4%B8%AD%E5%9B%BD%E9%AB%98%E8%A1%80%E5%8E%8B%E9%98%B2%E6%B2%BB%E6%8C%87%E5%8D%97+2024' },
    ],
  },
  {
    id: 'd18', name: '贝那普利', nameEn: 'Benazepril', target: '血管紧张素转换酶（ACE）',
    tech: '小分子', stage: '已上市', category: '降压',
    mechanism: '血管紧张素转换酶抑制剂（ACEI，普利类），减少血管紧张素 II 生成，同时增加缓激肽。',
    indication: '高血压，合并心衰、糖尿病肾病时常优先选用。',
    endpoint: '单药平均降收缩压约 10 mmHg（荟萃分析）；需注意干咳与血管性水肿风险。',
    source: '《中国高血压防治指南（2024 年修订版）》',
    image: 'https://upload.wikimedia.org/wikipedia/commons/5/50/Benazepril_structure.svg',
    imageCaption: '化学结构式',
    imageCredit: 'Wikimedia Commons',
    sourceLinks: [
      { label: '中国高血压防治指南（2024年）· PubMed检索', url: 'https://pubmed.ncbi.nlm.nih.gov/?term=%E4%B8%AD%E5%9B%BD%E9%AB%98%E8%A1%80%E5%8E%8B%E9%98%B2%E6%B2%BB%E6%8C%87%E5%8D%97+2024' },
    ],
  },
  {
    id: 'd19', name: '氢氯噻嗪 / 吲达帕胺', nameEn: 'Hydrochlorothiazide / Indapamide', target: '肾小管钠转运',
    tech: '小分子', stage: '已上市', category: '降压',
    mechanism: '利尿剂，促进钠与水的排泄，减少血容量；吲达帕胺为噻嗪样利尿剂，作用更持久。',
    indication: '高血压，老年、盐敏感、单纯收缩期高血压常优先选用；常作为联合治疗的基础药物。',
    endpoint: '单药平均降收缩压约 10 mmHg（荟萃分析）；需监测血钾、血糖与尿酸。',
    source: '《中国高血压防治指南（2024 年修订版）》',
    image: 'https://upload.wikimedia.org/wikipedia/commons/c/cc/Hydrochlorothiazide.svg',
    imageCaption: '化学结构式（氢氯噻嗪；本条目同时包含吲达帕胺）',
    imageCredit: 'Wikimedia Commons',
    sourceLinks: [
      { label: '中国高血压防治指南（2024年）· PubMed检索', url: 'https://pubmed.ncbi.nlm.nih.gov/?term=%E4%B8%AD%E5%9B%BD%E9%AB%98%E8%A1%80%E5%8E%8B%E9%98%B2%E6%B2%BB%E6%8C%87%E5%8D%97+2024' },
    ],
  },
  {
    id: 'd20', name: '美托洛尔', nameEn: 'Metoprolol', target: 'β1 肾上腺素受体',
    tech: '小分子', stage: '已上市', category: '降压',
    mechanism: 'β 受体阻滞剂，减慢心率、降低心输出量、抑制肾素释放。',
    indication: '高血压合并冠心病、心率快、心衰或心律失常时优先选用；不作为无合并症者的首选。',
    endpoint: '单药平均降收缩压约 10 mmHg（荟萃分析）。',
    source: '《中国高血压防治指南（2024 年修订版）》',
    image: 'https://upload.wikimedia.org/wikipedia/commons/c/c9/Metoprolol_structure.svg',
    imageCaption: '化学结构式',
    imageCredit: 'Wikimedia Commons',
    sourceLinks: [
      { label: '中国高血压防治指南（2024年）· PubMed检索', url: 'https://pubmed.ncbi.nlm.nih.gov/?term=%E4%B8%AD%E5%9B%BD%E9%AB%98%E8%A1%80%E5%8E%8B%E9%98%B2%E6%B2%BB%E6%8C%87%E5%8D%97+2024' },
    ],
  },
  {
    id: 'd21', name: 'Baxdrostat', nameEn: 'Baxdrostat（Baxfendy）', target: '醛固酮合成酶 CYP11B2',
    tech: '小分子', stage: '已上市', category: '难治性高血压',
    mechanism: '高选择性醛固酮合成酶抑制剂，阻断 CYP11B2，减少醛固酮生成；治疗剂量下不抑制皮质醇合成。',
    indication: '未控制或难治性高血压（在标准治疗基础上加用）；美国 FDA 于 2026 年 5 月 15 日批准（商品名 Baxfendy），推荐剂量 2 mg 每日一次。',
    endpoint: 'BaxHTN III期：2 mg 组 12 周诊室收缩压较基线下降 15.7 mmHg，安慰剂校正下降 9.8 mmHg；1 mg 组安慰剂校正下降 8.7 mmHg。II期 BrigHTN：2 mg 组安慰剂校正下降约 11 mmHg。美国 FDA 2026 年 5 月 15 日批准用于联用治疗未控制高血压。2026-11-06 NEJM 通讯：14 例原发性醛固酮增多症患者服药 6–12 个月后停药，随访最长 2 年，醛固酮标志物仍比治疗前低 99%，收缩压平均低 25 mmHg，近四分之一停用全部降压药且血压正常；为小样本观察性随访，前瞻性 ELIXIR 试验正在验证。II期 FigHTN（慢性肾病合并未控制高血压，195 例）：26 周时收缩压安慰剂校正下降 8.1 mmHg，尿白蛋白/肌酐比值较安慰剂组低 55.2%；2026-10-21 CJASN 事后中介分析提示，尿白蛋白降幅中仅约 13% 经由降压介导，提示可能存在不依赖降压的肾脏保护作用（探索性分析，尚待 III期验证）。',
    source: 'BaxHTN 试验（NEJM 2025），ClinicalTrials.gov NCT06034743；BrigHTN 试验（NEJM 2023）；FDA 批准（2026-05-15）；FigHTN 试验（JASN 2026），ClinicalTrials.gov NCT05432167',
    image: 'https://upload.wikimedia.org/wikipedia/commons/d/df/Baxdrostat.svg',
    imageCaption: '化学结构式',
    imageCredit: 'Wikimedia Commons',
    sourceLinks: [
      { label: 'BaxHTN（NEJM 2025）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/40888730/' },
      { label: 'FigHTN（JASN 2026）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/40913594/' },
      { label: 'FigHTN 中介分析（CJASN 2026）', url: 'https://journals.lww.com/cjasn/fulltext/10.2215/cjn.0000001248~effects-of-aldosterone-synthase-inhibitor-baxdrostat-on' },
      { label: 'ClinicalTrials.gov NCT05432167', url: 'https://clinicaltrials.gov/study/NCT05432167' },
      { label: '停药后持续缓解（NEJM 2026）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/43001732/' },
      { label: 'ClinicalTrials.gov NCT06034743', url: 'https://clinicaltrials.gov/study/NCT06034743' },
      { label: 'FDA 批准文件（NDA 219878）', url: 'https://www.accessdata.fda.gov/drugsatfda_docs/nda/2026/219878Orig1s000Approv.pdf' },
      { label: 'FDA 2026 年新药批准', url: 'https://www.fda.gov/drugs/novel-drug-approvals-fda/novel-drug-approvals-2026' },
    ],
  },
  {
    id: 'd22', name: 'Lorundrostat', nameEn: 'Lorundrostat（Lohypto）', target: '醛固酮合成酶 CYP11B2',
    tech: '小分子', stage: '已上市', category: '难治性高血压',
    mechanism: '醛固酮合成酶抑制剂，与 baxdrostat 同类机制，针对醛固酮驱动的高血压。',
    indication: '与其他降压药联用，治疗其他药物控制不佳的成人高血压；美国 FDA 于 2026 年 12 月 21 日批准（商品名 Lohypto，25 mg / 50 mg 片剂），为继 baxdrostat 后第二款获批的醛固酮合成酶抑制剂，推荐剂量 50 mg 每日一次，预计 2027 年 1 月初在美国上市。',
    endpoint: 'Launch-HTN III期（1,083 例未控制/难治性高血压）：50 mg 组 6 周自动诊室收缩压下降 16.9 mmHg，安慰剂校正 -9.1 mmHg（P<0.001）；12 周时安慰剂校正 -11.7 mmHg，结果发表于 JAMA 2025。Transform-HTN 开放标签延长试验（AHA 2026）：48 周时收缩压较 Launch-HTN 基线下降 17.8 mmHg，56% 的患者收缩压 <130 mmHg。FDA 批准基于 Launch-HTN、Advance-HTN 与 Explore-CKD；说明书警示高钾血症与低钠血症，用药前及治疗期间需监测血钾、血钠；eGFR 低至 30 ml/min/1.73 m² 的患者亦可使用（30–<60 者起始 25 mg 每日一次）。',
    source: 'Launch-HTN 试验（JAMA 2025，PMID 40587141）；Transform-HTN（AHA 2026）；Mineralys 公告（2026-12-21，GlobeNewswire）',
    image: 'https://upload.wikimedia.org/wikipedia/commons/1/19/Lorundrostat.svg',
    imageCaption: '化学结构式',
    imageCredit: 'Wikimedia Commons',
    sourceLinks: [
      { label: 'Launch-HTN（JAMA 2025）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/40587141/' },
      { label: 'Transform-HTN 公告（2026-11-08）· GlobeNewswire', url: 'https://www.morningstar.com/news/globe-newswire/9872602/mineralys-therapeutics-presents-new-late-breaking-data-from-transform-htn-open-label-extension-trial-of-lorundrostat-in-hypertension-at-aha-scientific-sessions-2026' },
      { label: 'ClinicalTrials.gov NCT06153693', url: 'https://clinicaltrials.gov/study/NCT06153693' },
      { label: 'FDA 批准公告（2026-12-21）· GlobeNewswire', url: 'https://www.morningstar.com/news/globe-newswire/9899633/fda-approves-mineralys-therapeutics-lohypto-lorundrostat-for-adults-with-hypertension-not-adequately-controlled-on-other-antihypertensive-medications' },
    ],
  },
  {
    id: 'd23', name: 'Zilebesiran', nameEn: 'Zilebesiran（ALN-AGT）', target: '血管紧张素原 AGT',
    tech: 'siRNA', stage: 'III期进行中', category: '降压',
    mechanism: 'GalNAc 偶联 siRNA，沉默肝脏血管紧张素原的 mRNA，从源头减少肾素-血管紧张素系统底物；单次注射作用持续数月。',
    indication: '轻中度及未控制高血压（在研适应症）。',
    endpoint: 'KARDIA-1 II期：300 mg 组 3 个月 24 小时动态收缩压安慰剂校正下降 16.7 mmHg（150 mg 组 -14.1，600 mg 组 -15.7），效果持续至 6 个月，血清血管紧张素原下降超过 90%；KARDIA-3 II期（高危人群加用）：300 mg 组 3 个月诊室收缩压安慰剂校正下降 5.0 mmHg，但因多重性校正未达到预设统计学显著性，联用利尿剂且基线收缩压 ≥140 mmHg 的亚组下降 9.2 mmHg；III期 ZENITH 结局试验 2025 年 8 月启动，约 11,000 人，尚未公布关键结果。',
    source: 'KARDIA-1 试验（JAMA 2024）；KARDIA-3 试验（ESC 2025）；Alnylam / Roche 公告（2025-08）',
    image: 'https://upload.wikimedia.org/wikipedia/commons/e/e7/Zilebesiran_structure.svg',
    imageCaption: '化学结构式',
    imageCredit: 'Wikimedia Commons',
    sourceLinks: [
      { label: 'KARDIA-1（JAMA 2024）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/38363577/' },
      { label: 'KARDIA-3（ESC 2025）· Roche / Alnylam 公告', url: 'https://www.roche.com/media/releases/med-cor-2025-08-30' },
      { label: 'ClinicalTrials.gov NCT06272487', url: 'https://clinicaltrials.gov/study/NCT06272487' },
    ],
  },
  {
    id: 'd24', name: 'Aprocitentan', nameEn: 'Aprocitentan（Tryvio）', target: '内皮素受体 ETA / ETB',
    tech: '小分子', stage: '已上市', category: '难治性高血压',
    mechanism: '双重内皮素受体拮抗剂，阻断内皮素的缩血管作用。',
    indication: '难治性高血压（美国 2024 年 3 月 FDA 批准）。',
    endpoint: 'PRECISION III期：4 周时诊室收缩压安慰剂校正下降约 3.8 mmHg，效果持续至 48 周。',
    source: 'PRECISION 试验（Lancet 2022）；FDA 批准公告（2024-03）',
    image: 'https://upload.wikimedia.org/wikipedia/commons/9/91/Aprocitentan.svg',
    imageCaption: '化学结构式',
    imageCredit: 'Wikimedia Commons',
    sourceLinks: [
      { label: 'PRECISION（Lancet 2022）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/36356632/' },
      { label: 'FDA 新药批准 2024', url: 'https://www.fda.gov/drugs/novel-drug-approvals-fda/novel-drug-approvals-2024' },
    ],
  },
  {
    id: 'd25', name: '肾去神经术', nameEn: 'Renal Denervation（RDN）', target: '肾交感神经',
    tech: '器械', stage: '已上市', category: '难治性高血压',
    mechanism: '经导管射频或超声消融肾动脉周围交感神经，降低交感神经活性与肾素释放。',
    indication: '难治性高血压或药物不耐受的患者（器械治疗）。',
    endpoint: '多项随机对照试验（SPYRAL HTN-ON MED、RADIANCE-HTN）显示诊室收缩压较对照组多降约 5–10 mmHg；美国 FDA 于 2023 年 11 月批准两款器械；2026 年 11 月 30 日 FDA 又批准桡动脉入路导管 Symplicity Spyral+，可经手腕桡动脉完成手术（未报告该导管自身的新临床数据）。',
    source: 'SPYRAL HTN-ON MED、RADIANCE-HTN 试验；FDA 批准公告（2023-11）；美敦力公告（2026-11-30）',
    image: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Renale_Denervation_Katholisches_Klinikum_Essen.jpg',
    imageCaption: '肾去神经术治疗示意图',
    imageCredit: 'Wikimedia Commons',
    sourceLinks: [
      { label: 'SPYRAL HTN-ON MED（Lancet 2022）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/35390320/' },
      { label: 'RADIANCE-HTN SOLO（Lancet 2018）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/29803590/' },
      { label: 'FDA 批准公告（2023-11）', url: 'https://www.fda.gov/news-events/press-announcements/fda-roundup-november-17-2023' },
      { label: '美敦力 Spyral+ 获批公告（2026-11-30）· PR Newswire', url: 'https://www.prnewswire.com/news-releases/medtronic-announces-fda-approval-for-symplicity-spyral-renal-denervation-catheter-optimized-for-radial-access-for-patients-with-uncontrolled-hypertension-302953043.html' },
    ],
  },
  {
    id: 'd26', name: '高血压疫苗', nameEn: 'Hypertension vaccines', target: '血管紧张素 II 等',
    tech: '疫苗', stage: '早期在研', category: '降压',
    mechanism: '通过疫苗诱导机体产生针对血管紧张素 II 等靶点的抗体，长期抑制升压通路。',
    indication: '高血压（探索性方向）。',
    endpoint: '早期在研，尚未进入 III 期，尚未公布关键结果。',
    source: '综述文献；早期临床试验登记',
    image: null,
    imageCaption: '暂无实物图',
    imageCredit: '',
    sourceLinks: [
      { label: '高血压疫苗 · PubMed检索', url: 'https://pubmed.ncbi.nlm.nih.gov/?term=hypertension+vaccine+angiotensin+II' },
    ],
  },
  {
    id: 'd31', name: '奥利萨森', nameEn: 'Olezarsen（Tryngolza）', target: 'APOC3',
    tech: '反义寡核苷酸（ASO）', stage: '已上市', category: '降脂',
    mechanism: '反义寡核苷酸，靶向肝脏载脂蛋白 C-III（apoC-III）的 mRNA，减少 apoC-III 生成，促进富含甘油三酯脂蛋白的分解与清除。',
    indication: '重度高甘油三酯血症：美国 FDA 于 2026 年 6 月批准用于空腹甘油三酯 ≥500 mg/dL 的成人，降低甘油三酯与急性胰腺炎风险；欧盟委员会于 2026 年 11 月 17 日批准用于空腹甘油三酯 ≥880 mg/dL 的成人，作为饮食辅助与联合降脂治疗。另已获批用于家族性乳糜微粒血症综合征（FCS）。',
    endpoint: 'CORE / CORE2 两项 III期试验（1,061 人）：6 个月时空腹甘油三酯安慰剂校正降幅 49.2–72.2 个百分点（按剂量与试验不同）；急性胰腺炎发生率低于安慰剂（率比 0.15）。',
    source: 'CORE / CORE2 试验（NEJM 2026）；Ionis 公告（2026-11-17）；FDA 批准公告（2026-06）',
    image: null,
    imageCaption: '暂无实物图',
    imageCredit: '',
    sourceLinks: [
      { label: 'CORE / CORE2（NEJM 2026）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/41211918/' },
      { label: 'Ionis 公告（2026-11-17）· 欧盟批准', url: 'https://ir.ionis.com/news-releases/news-release-details/tryngolzatm-olezarsen-approved-eu-severe-hypertriglyceridemia' },
      { label: 'ClinicalTrials.gov NCT05079919', url: 'https://clinicaltrials.gov/study/NCT05079919' },
      { label: 'ClinicalTrials.gov NCT05552326', url: 'https://clinicaltrials.gov/study/NCT05552326' },
    ],
  },
  {
    id: 'd32', name: 'VERVE-102', nameEn: 'VERVE-102', target: 'PCSK9（基因）',
    tech: '基因编辑', stage: 'II期', category: '降脂',
    mechanism: '体内腺嘌呤碱基编辑技术：编码腺嘌呤碱基编辑器的 mRNA 与靶向 PCSK9 的向导 RNA 包载于 GalNAc 脂质纳米粒中，单次静脉给药后永久性失活肝脏 PCSK9 基因。',
    indication: '杂合子家族性高胆固醇血症或早发冠心病（探索性适应症）。',
    endpoint: 'I期 Heart-2 试验（35 人）：最高剂量组 PCSK9 降幅 88%、LDL-C 降幅 62%（绝对值 -78 mg/dL）；15 名随访 ≥1 年的受试者降幅持续；无剂量限制性毒性。II期 HEART-3 试验（175 人，随机双盲安慰剂对照）2026-09-24 登记启动，正在招募中，主要终点为 90 天 LDL-C 较基线变化百分比，预计 2028-08 完成主要终点评估；尚无 II 期结果与心血管结局数据。',
    source: 'Vafai 等，NEJM 2026；ClinicalTrials.gov NCT06164730；ClinicalTrials.gov NCT07839936',
    image: 'https://upload.wikimedia.org/wikipedia/commons/1/1e/DsDNA_break_repair_and_CRISPR-based_genome_editing.svg',
    imageCaption: '基因编辑（CRISPR）机制示意（非本产品实物）',
    imageCredit: 'Wikimedia Commons',
    sourceLinks: [
      { label: 'Heart-2（NEJM 2026）', url: 'https://www.nejm.org/doi/abs/10.1056/NEJMoa2601283' },
      { label: 'ClinicalTrials.gov NCT06164730', url: 'https://clinicaltrials.gov/study/NCT06164730' },
      { label: 'ClinicalTrials.gov NCT07839936', url: 'https://clinicaltrials.gov/study/NCT07839936' },
    ],
  },
  {
    id: 'd33', name: '莱达西贝普', nameEn: 'Lerodalcibep（LEROCHOL® / Lyrokaul，乐瑞泊®）', target: 'PCSK9',
    tech: '融合蛋白', stage: '已上市', category: '降脂',
    mechanism: '第三代 PCSK9 抑制剂：由 PCSK9 结合域（Adnectin）与人血清白蛋白（HSA）组成的重组融合蛋白，以皮摩尔级亲和力结合 PCSK9，阻止其降解肝细胞 LDL 受体，从而加速 LDL-C 清除；作用原理与 PCSK9 单克隆抗体相同。',
    indication: '成人高胆固醇血症（含杂合子型家族性高胆固醇血症 HeFH），作为饮食与运动的辅助降低 LDL-C。',
    endpoint: '全球及中国临床研究显示 LDL-C 降幅持续 ≥60%，安全性与耐受性良好；自动注射器子研究中，最多 12 剂每月一次给药后，末次访视 LDL-C 较原始基线平均降低 65.4%。欧盟三项主要研究（EMA 评估）：478 名 HeFH 成人 24 周 LDL-C 平均下降约 51%（安慰剂上升 8%）；两项共 1,844 名 ASCVD 或高危成人研究 52 周分别下降 55% 与 49%（安慰剂下降 0.1% 与上升 0.3%）。2026-09-18 获欧盟上市许可（商品名 Lyrokaul，每月一次皮下注射）。尚无心血管结局数据。',
    source: '云顶新耀公告（2026-12-04）；美国 FDA 批准（2025-12-12）；EMA Lyrokaul 产品页（欧盟上市许可 2026-09-18）',
    sourceLinks: [
      { label: '云顶新耀公告（2026-12-04）· 官网', url: 'https://www.everestmedicines.com/news/everest-medicines-announces-china-nmpa/0e0bb668-6f7b-4ca7-bff3-20fe380ed3af' },
      { label: 'EMA Lyrokaul 产品页（欧盟上市许可 2026-09-18）', url: 'https://www.ema.europa.eu/en/medicines/human/EPAR/lyrokaul' },
      { label: 'Lerodalcibep · PubMed检索', url: 'https://pubmed.ncbi.nlm.nih.gov/?term=lerodalcibep' },
    ],
  },
  {
    id: 'd34', name: 'ARO-DIMER-PA', nameEn: 'ARO-DIMER-PA', target: 'PCSK9 + APOC3',
    tech: 'siRNA', stage: '早期在研', category: '降脂',
    mechanism: '双功能 siRNA：单个 RNAi 分子同时沉默肝脏 PCSK9 与 APOC3 两个基因的 mRNA，既减少 PCSK9 合成（增加肝细胞表面 LDL 受体、加速 LDL-C 清除），又减少 APOC3 生成（加速富含甘油三酯脂蛋白的清除）；为首个进入临床的双基因沉默 RNAi 候选药物。',
    indication: '混合型高脂血症（LDL-C 与甘油三酯同时升高），以降低动脉粥样硬化性心血管疾病风险（在研适应症）。',
    endpoint: 'I/IIa 期 ARO-DIMER-PA-1001 单剂量递增部分（31 人，AHA 2026）：单次给药后 PCSK9 平均下降 50%–89%、APOC3 下降 43%–95%；LDL-C 平均下降 26%–65%，甘油三酯中位下降 56%–78%；ApoB 下降 32%–66%，残余胆固醇下降 52%–73%。总体耐受良好，未报告严重不良事件，最常见不良事件为注射部位红斑；最高剂量 400 mg 组不良事件较多。多剂量递增部分进行中，尚无心血管结局数据。',
    source: 'Cleveland Clinic ConsultQD（AHA 2026 年会）；Arrowhead 公告；ClinicalTrials.gov NCT07223658',
    sourceLinks: [
      { label: 'Cleveland Clinic ConsultQD（AHA 2026）', url: 'https://consultqd.clevelandclinic.org/one-sirna-can-lower-both-ldl-c-and-triglycerides' },
      { label: 'Arrowhead 公告 · BusinessWire', url: 'https://www.businesswire.com/news/home/20260127479152/en/' },
      { label: 'ClinicalTrials.gov NCT07223658', url: 'https://clinicaltrials.gov/study/NCT07223658' },
    ],
  },
  {
    id: 'd35', name: 'YKYY029', nameEn: 'YKYY029', target: '血管紧张素原（AGT）',
    tech: 'siRNA', stage: '早期在研', category: '降压',
    mechanism: '靶向血管紧张素原（AGT）基因的小干扰 RNA（siRNA）药物：沉默肝脏 AGT mRNA 表达，从上游抑制肾素-血管紧张素-醛固酮系统（RAAS）过度激活；采用悦康自主研发的 siRNA 序列修饰模板，公司享有全球独占权益。与 zilebesiran 同属 AGT 靶向 siRNA 路线。',
    indication: '高血压（已获中国 NMPA 与美国 FDA 临床试验批准）；慢性肾脏病（2026 年 12 月新增适应症获 NMPA 临床试验批准）。',
    endpoint: '在研中，尚未公布关键结果。临床前研究显示可高效、持久抑制肝脏 hAGT mRNA 与蛋白水平，显著降低血压与尿白蛋白/肌酐比值，改善模型动物代谢状态并延缓肾病进展；人体安全性与有效性尚需临床试验验证。',
    source: '悦康药业公告（2026-12-08）',
    sourceLinks: [
      { label: '悦康药业公告（2026-12-08）· 新浪财经转载', url: 'https://finance.sina.com.cn/stock/bxjj/2026-12-08/doc-inkcmkmi3016698.shtml' },
    ],
  },
  {
    id: 'd36', name: 'CIN-111', nameEn: 'CIN-111', target: '血管紧张素原（AGT）',
    tech: 'siRNA', stage: '早期在研', category: '降压',
    mechanism: '长效小干扰 RNA（siRNA），沉默肝脏血管紧张素原（AGT）表达，从源头减少肾素-血管紧张素-醛固酮系统（RAAS）底物；设计目标为每年给药 1–2 次。与 zilebesiran、YKYY029 同属 AGT 靶向 siRNA 路线。',
    indication: '高血压（在研适应症）；CinPressa 已获得 CIN-111 中国以外地区独占许可。',
    endpoint: '在研中，尚未公布关键结果。美国 FDA 已批准其新药临床试验申请（IND），首次人体 I 期单次剂量递增、随机安慰剂对照研究已开始给药，纳入轻中度高血压成人，随访最长 48 周，观察血浆 AGT 与血压变化的持续时间；企业公告称起始（最低）剂量已见血浆 AGT 显著下降（未披露具体数值）。该药尚未获任何监管机构批准上市。',
    source: 'CinRx / CinPressa 公告（2026-12-15，Business Wire）',
    sourceLinks: [
      { label: 'CinPressa 公告（2026-12-15）', url: 'https://www.cinpressa.com/news/2026-12-15-cinpressa-launch' },
      { label: 'Business Wire 公告原文（2026-12-15）', url: 'https://www.businesswire.com/news/home/20261215426893/en/CinRx-Pharma-Launches-CinPressa-Pharma-to-Develop-CIN-111-a-Long-Acting-Angiotensinogen-siRNA-and-Announces-FDA-IND-Clearance-and-First-in-Human-Dosing' },
    ],
  },
  {
    id: 'd37', name: 'Plozasiran', nameEn: 'Plozasiran（REDEMPLO®）', target: '载脂蛋白 C-III（APOC3）',
    tech: 'siRNA', stage: '已上市', category: '降脂',
    mechanism: '小干扰 RNA（siRNA），抑制肝脏载脂蛋白 C-III（APOC3）生成；APOC3 会减慢甘油三酯的分解与清除，沉默 APOC3 可显著降低甘油三酯水平。每 3 个月皮下注射一次，可自行给药。',
    indication: '已获美国 FDA、欧盟委员会、英国 MHRA、加拿大卫生部、中国 NMPA 与澳大利亚 TGA 批准，作为饮食辅助降低家族性乳糜微粒血症综合征（FCS）成人的甘油三酯；重度高甘油三酯血症（sHTG）扩展适应症补充申请已获美国 FDA 受理并给予优先审评（2026-12-18，PDUFA 目标日期 2027-05-02），尚未批准。赛诺菲持有大中华区开发与商业化权利。',
    endpoint: 'III 期 SHASTA-3 / SHASTA-4（共 757 名 sHTG 成人，25 mg 于基线及第 3、6、9 个月给药）：第 12 个月甘油三酯较基线中位降幅分别为 79% 与 81%；甘油三酯降至 500 mg/dL 以下者占 91% 与 93%（安慰剂 51% 与 50%），降至 150 mg/dL 以下者占 52% 与 55%（安慰剂 8% 与 2%）；合并分析急性胰腺炎事件率较安慰剂降低 78%（率比 0.22，95% CI 0.07–0.67，p=0.008）。合并安全性人群不良事件两组均为 73%，严重不良事件 8% 对 10%。',
    source: 'Arrowhead 公告（2026-12-18，Business Wire）；SHASTA-3 / SHASTA-4 结果发表于 NEJM',
    sourceLinks: [
      { label: 'Arrowhead 公告原文（2026-12-18，Business Wire）', url: 'https://www.businesswire.com/news/home/20261218734737/en/Arrowhead-Pharmaceuticals-Announces-U.S.-FDA-Acceptance-of-Plozasiran-Supplemental-New-Drug-Application-with-Priority-Review-and-PDUFA-Goal-Date-of-May-2-2027' },
    ],
  },
  {
    id: 'd38', name: 'Laroprovstat', nameEn: 'Laroprovstat（AZD0780）', target: 'PCSK9',
    tech: '口服小分子', stage: 'III期进行中', category: '降脂',
    mechanism: '口服小分子 PCSK9 抑制剂，每日一次、无进食限制；与 enlicitide 竞争性阻断 PCSK9 与 LDL 受体结合不同，laroprovstat 抑制 PCSK9 介导的 LDL 受体溶酶体转运降解，使更多 LDL 受体回到肝细胞表面清除 LDL-C。',
    indication: '高胆固醇血症（在研适应症，阿斯利康开发）；单药与 laroprovstat/瑞舒伐他汀固定剂量复方均在 III 期开发中，尚未获任何监管机构批准上市。',
    endpoint: 'II 期 PURSUIT 试验（428 名已用中高强度他汀的高胆固醇血症患者，NCT06173570）：12 周时 1 / 3 / 10 / 30 mg 组 LDL-C 安慰剂校正降幅分别为 35.3% / 37.9% / 45.2% / 50.7%；30 mg 组 84% 达到 LDL-C <70 mg/dL 目标（安慰剂 13%）；不良事件 38.2% 对 32.6%，因不良事件停药 1.5% 对 2.3%。III 期项目包括 AZURE-LDL / AZURE-HeFH（单药）与 reAZURE-PLUS / reAZURE-NAIVE（与瑞舒伐他汀复方），阿斯利康预计首批 III 期数据 2027 年上半年公布；心血管结局试验 reAZURE-AMI（急性心梗住院患者，计划入组 10,000 人，NCT07956039）已于 2026-11-24 在 ClinicalTrials.gov 首次登记，主要终点为首次 MACE-PLUS 事件时间，尚未公布关键结果。',
    source: 'PURSUIT 试验（JACC 2025，NCT06173570）；阿斯利康 2026 年三季度业绩材料（2026-10-30）；ClinicalTrials.gov NCT07956039 / NCT07619118',
    sourceLinks: [
      { label: 'PURSUIT 试验（JACC 2025）', url: 'https://www.sciencedirect.com/science/article/pii/S0735109725059078' },
      { label: 'ClinicalTrials.gov NCT06173570（PURSUIT）', url: 'https://clinicaltrials.gov/study/NCT06173570' },
      { label: 'ClinicalTrials.gov NCT07956039（reAZURE-AMI）', url: 'https://clinicaltrials.gov/study/NCT07956039' },
      { label: 'ClinicalTrials.gov NCT07619118（laroprovstat/瑞舒伐他汀复方 III 期）', url: 'https://clinicaltrials.gov/study/NCT07619118' },
    ],
  },
  {
    id: 'd39', name: '托莱西单抗', nameEn: 'Tafolecimab（信必乐® / SINTBILO®，IBI306）', target: 'PCSK9',
    tech: '单克隆抗体', stage: '已上市', category: '降脂',
    mechanism: '信达生物自主研发的全人源 IgG2 单克隆抗体，特异性结合 PCSK9，减少 PCSK9 介导的低密度脂蛋白受体（LDLR）内吞，增加 LDL-C 清除。',
    indication: '已在中国获批用于成人原发性高胆固醇血症（包括杂合子家族性与非家族性）及混合型血脂异常，并纳入国家医保目录，为国产首个获批上市的 PCSK9 抗体药物；一线单药治疗非家族性高胆固醇血症或混合型血脂异常的新增适应症申请已于 2026 年 12 月 22 日获 NMPA 药审中心（CDE）受理，受理不等于批准。',
    endpoint: 'CREDIT-5 III期（一线单药，198 名中国非家族性高胆固醇血症与混合型血脂异常患者）：12 周时 LDL-C 较基线下降 65.19%（150 mg 每两周）与 64.01%（450 mg 每四周），安慰剂组分别为 -6.61% 与 -4.31%（p<0.0001），非 HDL-C、ApoB 与 Lp(a) 亦显著下降。',
    source: '信达生物公告（2026-11-08，CREDIT-5 结果；2026-12-22，新适应症申请获受理）；ClinicalTrials.gov NCT07473960',
    sourceLinks: [
      { label: '信达生物公告（2026-12-22）· PRNewswire', url: 'https://en.prnasia.com/story/561432-0.shtml' },
      { label: 'CREDIT-5 结果公告（2026-11-08）· PRNewswire', url: 'https://www.prnewswire.com/news-releases/innovent-announces-phase-3-credit-5-study-met-primary-endpoint-sintbilo-tafolecimab-injection-as-first-line-monotherapy-treatment-for-hyperlipidemia-demonstrated-potent-lipid-lowering-efficacy-302932681.html' },
      { label: 'ClinicalTrials.gov NCT07473960', url: 'https://clinicaltrials.gov/study/NCT07473960' },
    ],
  },
  {
    id: 'd40', name: 'BC923注射液', nameEn: 'BC923 Injection', target: '血管紧张素原（AGT）',
    tech: '小核酸', stage: '早期在研', category: '降压',
    mechanism: '靶向血管紧张素原（AGT）的小核酸药物（步长制药公告以“AGT 靶点小核酸药物”描述同类竞品），从上游减少肾素-血管紧张素-醛固酮系统（RAAS）底物；与 zilebesiran、YKYY029、CIN-111 同属 AGT 靶向小核酸路线。公告未披露具体序列、给药间隔与降压数据。',
    indication: '高血压（在研适应症，化学药品 1 类，注射剂 1ml:200mg）；2026 年 10 月获中国 NMPA《药物临床试验批准通知书》，2026 年 12 月获北京友谊医院生命伦理委员会审查同意，正式开展 I 期临床研究。',
    endpoint: '在研中，尚未公布关键结果。I 期为随机、双盲、安慰剂对照研究，评价 BC923 注射液在健康成年参与者和轻度高血压患者中的安全性、耐受性、药代动力学和药效学；公告未披露样本量、剂量与结果。截至 2026 年 11 月 30 日项目研发投入约 4,114 万元；公告称目前全球尚无 AGT 靶点小核酸药物获批上市。',
    source: '步长制药公告《关于控股子公司药品临床试验取得进展的公告》（2026-12-24 发布，董事会落款 2026-12-25）',
    sourceLinks: [
      { label: '步长制药公告原文（2026-12-24）· 凤凰网转载', url: 'https://feng.ifeng.com/c/8z8NKgnI3f5' },
      { label: '步长制药公告报道（2026-12-24）· 新浪财经', url: 'https://finance.sina.com.cn/stock/zqgd/2026-12-24/doc-inkffwuf7511671.shtml' },
    ],
  },
  {
    id: 'd41', name: 'BEBT-706注射液', nameEn: 'BEBT-706 Injection', target: 'PCSK9 / LPA（载脂蛋白(a)）',
    tech: 'siRNA', stage: '早期在研', category: 'Lp(a)',
    mechanism: '广州必贝特自主研发的 PCSK9/Lp(a) 双靶点小干扰 RNA（siRNA），基于 GDOC（GalNAc 双寡核苷酸偶联物）递送平台，同时靶向编码 PCSK9 的 mRNA 与编码载脂蛋白(a)［apo(a)］的 LPA mRNA；皮下注射后经去唾液酸糖蛋白受体（ASGPR）介导的内吞递送至肝细胞，同时沉默 LPA 与 PCSK9 基因表达，一方面减少 Lp(a) 生成，另一方面减少低密度脂蛋白受体（LDLR）降解、增强肝脏对 LDL 的清除。',
    indication: '拟用于治疗伴有脂蛋白(a)水平升高且低密度脂蛋白胆固醇水平高于其个体治疗目标的成年患者（在研适应症）；临床试验申请已于 2026 年 12 月获中国 NMPA 受理（受理号 CXHL2601648），受理不等于临床试验批准，尚需获得 NMPA 临床试验批准后才能开展研究。',
    endpoint: '在研中，尚未公布关键结果。非临床研究显示，人源化基因工程小鼠模型中单次给予 10 mg/kg BEBT-706 后，血清 Lp(a) 与 PCSK9 水平的最大降幅均不低于 93%；另一项小鼠试验中，与两种单靶点 siRNA 联合给药对照组相比，BEBT-706 组表现出更强且更持久的双靶点抑制作用。公告未披露人体剂量、给药间隔、试验分期与任何临床数据，动物结果不能推断人体疗效与安全性。',
    source: '广州必贝特医药股份有限公司公告《自愿披露关于 BEBT-706 临床试验申请获得国家药品监督管理局受理的公告》（公告编号 2026-041，2026-12-25 披露，董事会落款 2026-12-26）· 巨潮资讯',
    sourceLinks: [
      { label: '必贝特公告原文（2026-12-25，公告编号 2026-041）· 巨潮资讯', url: 'https://www.cninfo.com.cn/new/disclosure/detail?plate=sse&orgId=9900056244&stockCode=688759&announcementId=1225747613&announcementTime=2026-12-25%2008:00' },
    ],
  },
  {
    id: 'd42', name: 'HDY015（QCZ484 + 英克司兰）', nameEn: 'HDY015 (QCZ484 + Inclisiran)', target: '血管紧张素原（AGT）+ PCSK9',
    tech: 'siRNA', stage: 'II期', category: '降压',
    mechanism: '诺华的双靶点 siRNA 自由联合方案：QCZ484 为靶向肝脏血管紧张素原（AGT）mRNA 的 GalNAc-siRNA，从上游减少肾素-血管紧张素系统底物以降低血压；英克司兰为靶向 PCSK9 的 siRNA，减少 LDL 受体降解以降低 LDL-C。两药在 II 期研究中于第 1 天各给药一次，探索一次给药同时兼顾降压与降脂的药效学与安全性；该联合用法尚在研究中，疗效与安全性尚未确立。',
    indication: '原发性高血压合并高胆固醇血症（在研适应症）；II 期研究（NCT07610278）招募 18–75 岁、诊室收缩压 ≥130 且 <175 mmHg（服用 0–2 种降压药）、他汀稳定治疗下空腹 LDL-C ≥70 且 <190 mg/dL、甘油三酯 <400 mg/dL 的参与者，计划入组 120 人，2026 年 5 月 29 日启动，登记状态为招募中（2026-12-18 更新）。',
    endpoint: '在研中，尚未公布关键结果。II 期为多中心、随机、双盲、析因设计研究，比较 QCZ484 与英克司兰联合、QCZ484 单用、英克司兰单用与安慰剂的药效学、安全性和耐受性，研究最长 12 个月，预计 2028 年 1 月 28 日完成。QCZ484 首次人体研究（ESC 2026 摘要）：≥150 mg 剂量第 29 天起 AGT 抑制 >90%，>80% 抑制持续至第 24 周及以后；轻度高血压患者 150 mg 与 300 mg 组第 4 周 24 小时动态收缩压最大降幅 >12 mmHg、舒张压 >5 mmHg，降压效果持续至 6 个月，总体耐受性良好。联合方案能否同时实现持续降压与降脂尚待本研究验证。',
    source: '诺华临床试验登记页 NCT07610278（2026-12-18 更新）；QCZ484 首次人体研究 ESC 2026 摘要（2026-08-30）',
    sourceLinks: [
      { label: '诺华临床试验页 NCT07610278（2026-12-18 更新）', url: 'https://www.novartis.com/clinicaltrials/study/nct07610278' },
      { label: 'QCZ484 首次人体研究摘要（ESC 2026）', url: 'https://file1.dxycdn.com/p/s183/2026/0828/479/0270745060825823902.html' },
    ],
  },
  {
    id: 'd43', name: '瑞卡西单抗', nameEn: 'Recaticimab', target: 'PCSK9',
    tech: '单克隆抗体', stage: '已上市', category: '降脂',
    mechanism: '恒瑞医药自主研发的抗 PCSK9 单克隆抗体，抑制 PCSK9 与低密度脂蛋白受体（LDLR）结合，增加能够清除血液中低密度脂蛋白的 LDLR 数量，从而降低 LDL-C 水平。注射间隔可长达 8 周，可提供单月、双月的灵活用药方案，给药间隔延长时治疗剂量同比例增加。',
    indication: '2025 年 1 月在国内获批上市（注射用瑞卡西单抗，规格 150mg，受理号 CXSS2300046）：在控制饮食的基础上，与他汀类药物、或者与他汀类药物及其他降脂疗法联合用药，用于接受中等或以上剂量他汀类药物治疗仍无法达到 LDL-C 目标的原发性高胆固醇血症（包括杂合子型家族性和非家族性高胆固醇血症）和混合型血脂异常的成人患者；或单药用于非家族性高胆固醇血症和混合型血脂异常的成人患者，以降低 LDL-C、总胆固醇（TC）、载脂蛋白 B（ApoB）水平。2026 年 9 月另获 NMPA 同意开展 III 期临床试验，申请适应症为颅内动脉粥样硬化性狭窄的成人患者，以降低卒中复发风险（受理号 CXSL2600655，该适应症尚在研究中，疗效尚未确立）。',
    endpoint: '已上市适应症以降低 LDL-C、TC、ApoB 为批准终点；颅内动脉粥样硬化性狭窄降低卒中复发风险的 III 期研究在研中，尚未公布关键结果。',
    source: '恒瑞医药公告：关于获得药品注册证书的公告（2025-01-12，公告编号临 2025-007）；关于获得药物临床试验批准通知书的公告（2026-09-15，公告编号临 2026-146）',
    sourceLinks: [
      { label: '恒瑞医药获药品注册证书公告（2025-01-12）', url: 'https://static.cninfo.com.cn/finalpage/2025-01-13/1222314246.PDF' },
      { label: '恒瑞医药获临床试验批准通知书公告（2026-09-15）', url: 'https://static.cninfo.com.cn/finalpage/2026-09-16/1225564909.PDF' },
    ],
  },
];

// ---------------- 前沿技术雷达：研发事件（按时间倒序，截至 2026-12-04） ----------------
// type: 试验推进 | 结果公布 | 获批 | 失败/未达终点 | 指南更新
export const RADAR_EVENTS = [
  {
    id: 'e54', date: '2026-12-28', type: '失败/未达终点', level: '一般',
    title: '诺华终止 pelacarsen 其余四项 III 期研究：Lp(a)HORIZON 未达终点后 ASCVD 项目全面收尾',
    summary: 'ClinicalTrials.gov 登记显示，诺华已终止 pelacarsen（TQJ230，靶向 apo(a) 的反义寡核苷酸）其余四项 III 期研究，四项登记的终止原因一致：申办方在 Lp(a)HORIZON 研究（NCT04023552）未达到主要终点后终止研究。四项分别为：ADD-VANTAGE（NCT06813911，246 名已确诊 ASCVD、Lp(a) ≥175 nmol/L 且 LDL-C >70 mg/dL 患者，在英克司兰背景治疗上加用 pelacarsen 或安慰剂，主要终点为第 6 个月 Lp(a) 变化；2026 年 10 月 25 日实际完成，登记 12 月 18 日更新为已终止）；HORIZON 完成者开放标签延长（NCT07517263，4,309 人，评价长期安全性与耐受性；2026 年 11 月 18 日实际完成，登记 12 月 28 日更新）；滚动延长项目（NCT06875973，322 人；2026 年 10 月 23 日实际完成，登记 11 月 27 日更新）；血浆分离置换母研究开放标签延长（NCT05900141，41 人；2026 年 10 月 15 日实际完成，登记 11 月 10 日更新）。背景为 Lp(a)HORIZON（8,323 人）中 pelacarsen 使 Lp(a) 下降约 78%，但主要心血管终点未达到（12.3% 对 12.1%，HR 1.02），诺华此前已宣布终止其 ASCVD 开发项目；本次四项终止为该决定的登记落地，未公布新的疗效结果，登记亦未将安全性列为终止原因。本条为 2026-12-29 回填的站内缺口，非当日新消息。',
    source: 'ClinicalTrials.gov 登记 NCT06813911（2026-12-18 更新）、NCT07517263（2026-12-28 更新）、NCT06875973（2026-11-27 更新）、NCT05900141（2026-11-10 更新）；Lp(a)HORIZON（NEJM 2026-11-07）',
    sourceLinks: [
      { label: 'ClinicalTrials.gov NCT06813911（ADD-VANTAGE，已终止）', url: 'https://clinicaltrials.gov/study/NCT06813911' },
      { label: 'ClinicalTrials.gov NCT07517263（HORIZON 延长，已终止）', url: 'https://clinicaltrials.gov/study/NCT07517263' },
      { label: 'ClinicalTrials.gov NCT06875973（滚动延长，已终止）', url: 'https://clinicaltrials.gov/study/NCT06875973' },
      { label: 'ClinicalTrials.gov NCT05900141（开放标签延长，已终止）', url: 'https://clinicaltrials.gov/study/NCT05900141' },
    ],
    drug: 'Pelacarsen', target: 'Lp(a)', tech: '反义寡核苷酸', stage: 'III期完成',
  },
  {
    id: 'e52', date: '2026-12-25', type: '试验推进', level: '一般',
    title: '必贝特 BEBT-706（PCSK9/Lp(a) 双靶点 siRNA）临床试验申请获 NMPA 受理',
    summary: '广州必贝特医药股份有限公司 2026 年 12 月 25 日披露公告（公告编号 2026-041，董事会落款 12 月 26 日），公司自主研发的 PCSK9/Lp(a) 双靶点小干扰 RNA（siRNA）药物 BEBT-706 注射液临床试验申请已获中国国家药品监督管理局（NMPA）正式受理，受理号 CXHL2601648，申请事项为境内生产药品注册临床试验。BEBT-706 基于 GDOC（GalNAc 双寡核苷酸偶联物）递送平台，同时靶向编码 PCSK9 的 mRNA 与编码载脂蛋白(a)［apo(a)］的 LPA mRNA，皮下注射后经 ASGPR 介导内吞递送至肝细胞，同时沉默两基因表达，拟用于治疗伴有脂蛋白(a)水平升高且低密度脂蛋白胆固醇水平高于其个体治疗目标的成年患者。非临床研究显示，人源化基因工程小鼠单次给予 10 mg/kg 后，血清 Lp(a) 与 PCSK9 水平最大降幅均不低于 93%，另一项小鼠试验中双靶点抑制较两种单靶点 siRNA 联合给药更强且更持久。公告未披露人体剂量、给药间隔、试验分期与任何临床数据；受理不等于临床试验批准，尚需获得 NMPA 临床试验批准，动物结果不能推断人体疗效。',
    source: '广州必贝特医药股份有限公司公告（公告编号 2026-041，2026-12-25 披露，董事会落款 2026-12-26）· 巨潮资讯',
    sourceLinks: [
      { label: '必贝特公告原文（2026-12-25，公告编号 2026-041）· 巨潮资讯', url: 'https://www.cninfo.com.cn/new/disclosure/detail?plate=sse&orgId=9900056244&stockCode=688759&announcementId=1225747613&announcementTime=2026-12-25%2008:00' },
    ],
    drug: 'BEBT-706注射液', target: 'PCSK9 / LPA（载脂蛋白(a)）', tech: 'siRNA', stage: '早期在研',
  },
  {
    id: 'e51', date: '2026-12-24', type: '试验推进', level: '一般',
    title: '步长制药 BC923 注射液（AGT 靶向小核酸）正式开展 I 期临床研究',
    summary: '步长制药 2026 年 12 月 24 日公告，控股子公司北京博源润步的在研品种 BC923 注射液已获得首都医科大学附属北京友谊医院生命伦理委员会伦理审查意见（结论为同意），正式开展 I 期临床研究。该药为化学药品 1 类、注射剂（1ml:200mg），适应症为高血压，2026 年 10 月已获中国 NMPA 核准签发的《药物临床试验批准通知书》（10 月 29 日披露，公告编号 2026-150）。本次 I 期为随机、双盲、安慰剂对照研究，评价 BC923 注射液在健康成年参与者和轻度高血压患者中的安全性、耐受性、药代动力学和药效学；公告未披露样本量、剂量、给药间隔与任何结果数据。截至 2026 年 11 月 30 日，该项目研发投入约 4,114 万元。公告称据药智全球药物数据，目前全球尚无 AGT（血管紧张素原）靶点小核酸药物获批上市，同靶点小核酸药物均处于临床或临床前开发阶段；BC923 与 zilebesiran、YKYY029、CIN-111 同属 AGT 靶向小核酸路线，降压效果与持续时间尚待临床数据验证，临床试验批准不等于上市批准。',
    source: '步长制药公告（2026-12-24 发布，董事会落款 2026-12-25）',
    sourceLinks: [
      { label: '步长制药公告原文（2026-12-24）· 凤凰网转载', url: 'https://feng.ifeng.com/c/8z8NKgnI3f5' },
      { label: '步长制药公告报道（2026-12-24）· 新浪财经', url: 'https://finance.sina.com.cn/stock/zqgd/2026-12-24/doc-inkffwuf7511671.shtml' },
    ],
    drug: 'BC923注射液', target: '血管紧张素原（AGT）', tech: '小核酸', stage: '早期在研',
  },
  {
    id: 'e48', date: '2026-12-22', type: '试验推进', level: '重要',
    title: '信必乐（托莱西单抗）一线单药治疗高脂血症新增适应症申请获 NMPA 受理',
    summary: '信达生物 2026 年 12 月 22 日宣布，其自主研发的 PCSK9 单抗信必乐®（托莱西单抗注射液，研发编号 IBI306）新增适应症上市许可申请已获中国国家药品监督管理局（NMPA）药品审评中心（CDE）受理，拟单药用于治疗非家族性高胆固醇血症或混合型血脂异常。申请基于 III期 CREDIT-5 研究（NCT07473960）：198 名中国患者中，12 周时 LDL-C 较基线下降 65.19%（150 mg 每两周）与 64.01%（450 mg 每四周），安慰剂组分别为 -6.61% 与 -4.31%（p<0.0001），全部关键次要终点亦达标，非 HDL-C、ApoB 与 Lp(a) 显著下降，未见新的安全性信号。托莱西单抗为国产首个获批上市的 PCSK9 抗体药物，已纳入国家医保目录，现行获批适应症为成人原发性高胆固醇血症及混合型血脂异常；本次为向一线单药（不依赖他汀）用法的扩展，受理不等于批准，审评结果待揭晓。',
    source: '信达生物公告（2026-12-22，PRNewswire）；ClinicalTrials.gov NCT07473960',
    sourceLinks: [
      { label: '信达生物公告原文（2026-12-22）· PRNewswire', url: 'https://en.prnasia.com/story/561432-0.shtml' },
      { label: 'ClinicalTrials.gov NCT07473960', url: 'https://clinicaltrials.gov/study/NCT07473960' },
    ],
    drug: 'Tafolecimab', target: 'PCSK9', tech: '单克隆抗体', stage: '已上市',
  },
  {
    id: 'e49', date: '2026-12-21', type: '获批', level: '重要',
    title: 'Lorundrostat（Lohypto）获美国 FDA 批准：第二款醛固酮合成酶抑制剂',
    summary: 'Mineralys Therapeutics 2026 年 12 月 21 日宣布，美国 FDA 已批准 lorundrostat（商品名 Lohypto）25 mg 与 50 mg 片剂，与其他降压药联用，治疗其他药物控制不佳的成人高血压；这是继 2026 年 5 月 baxdrostat（Baxfendy）之后第二款获批的醛固酮合成酶抑制剂，预计 2027 年 1 月初在美国上市。批准基于 Launch-HTN、Advance-HTN 与 Explore-CKD 三项试验：Launch-HTN 中 50 mg 组收缩压较基线下降 16.8 mmHg（第 6 周主要终点）与 19.0 mmHg（第 12 周），安慰剂校正降幅分别为 8.9 与 11.6 mmHg，降压最早于第 2 周出现并在 Transform-HTN 延长试验中维持至第 48 周。推荐剂量为 50 mg 每日一次；高钾血症或低钠血症风险较高者以 25 mg 起始，eGFR 30–<60 ml/min/1.73 m² 者用 25 mg 每日一次，公司称其为同类中唯一可用至 eGFR 30 的获批药物。说明书警示高钾血症与低钠血症，用药前及治疗期间需监测血钾、血钠；最常见不良反应（>5% 且高于安慰剂）为肾功能受损、低钠血症、高钾血症与低血压。',
    source: 'Mineralys 公告（2026-12-21，GlobeNewswire）；Launch-HTN 试验（JAMA 2025）',
    sourceLinks: [
      { label: 'Mineralys 公告原文（2026-12-21）· GlobeNewswire', url: 'https://www.morningstar.com/news/globe-newswire/9899633/fda-approves-mineralys-therapeutics-lohypto-lorundrostat-for-adults-with-hypertension-not-adequately-controlled-on-other-antihypertensive-medications' },
      { label: 'Launch-HTN（JAMA 2025）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/40587141/' },
      { label: 'ClinicalTrials.gov NCT06153693', url: 'https://clinicaltrials.gov/study/NCT06153693' },
    ],
    drug: 'Lorundrostat', target: 'CYP11B2', tech: '小分子', stage: '已上市',
  },
  {
    id: 'e46', date: '2026-12-18', type: '试验推进', level: '重要',
    title: 'Plozasiran（REDEMPLO）重度高甘油三酯血症补充申请获美国 FDA 受理并优先审评，PDUFA 目标日期 2027-05-02',
    summary: 'Arrowhead Pharmaceuticals 2026 年 12 月 18 日宣布，美国 FDA 已受理 plozasiran（商品名 REDEMPLO）用于治疗重度高甘油三酯血症（sHTG，甘油三酯 >500 mg/dL）的补充新药申请（sNDA），并给予优先审评，PDUFA 目标行动日期为 2027 年 5 月 2 日。该申请此前已被纳入 FDA 的 STAR（分段实时审评）试点项目，符合条件的申请审评周期为 6 个月（标准为 10 个月），FDA 有可能在目标日期前至少 1 个月作出决定。申请依据为两项随机、双盲、安慰剂对照 III 期研究 SHASTA-3 与 SHASTA-4（结果已发表于《新英格兰医学杂志》），共纳入 757 名 sHTG 成人，plozasiran 25 mg 或安慰剂于基线及第 3、6、9 个月给药；第 12 个月甘油三酯较基线中位降幅分别为 79% 与 81%，甘油三酯降至 500 mg/dL 以下者占 91% 与 93%（安慰剂 51% 与 50%），降至 150 mg/dL 以下者占 52% 与 55%（安慰剂 8% 与 2%，均为 p<0.001）；合并分析显示经裁定的急性胰腺炎事件率较安慰剂降低 78%（率比 0.22，95% CI 0.07–0.67，p=0.008）。合并安全性人群中治疗期不良事件两组均为 73%，严重不良事件 plozasiran 组 8%、安慰剂组 10%，因不良事件停药两组均为 1%；血糖控制恶化 14% 对 9%，腹泻 6% 对 3%。Plozasiran 为靶向载脂蛋白 C-III（APOC3）的 siRNA，每 3 个月皮下注射一次；目前已获美国 FDA、欧盟委员会、英国 MHRA、加拿大卫生部、中国 NMPA 与澳大利亚 TGA 批准作为饮食辅助降低家族性乳糜微粒血症综合征（FCS）成人的甘油三酯，本次为向更广泛 sHTG 人群的适应症扩展，受理与优先审评不等于批准，审评结果待 2027 年 5 月前后揭晓。',
    source: 'Arrowhead 公告（2026-12-18，Business Wire）；SHASTA-3 / SHASTA-4 结果发表于 NEJM',
    sourceLinks: [
      { label: 'Arrowhead 公告原文（2026-12-18，Business Wire）', url: 'https://www.businesswire.com/news/home/20261218734737/en/Arrowhead-Pharmaceuticals-Announces-U.S.-FDA-Acceptance-of-Plozasiran-Supplemental-New-Drug-Application-with-Priority-Review-and-PDUFA-Goal-Date-of-May-2-2027' },
    ],
    drug: 'Plozasiran', target: '载脂蛋白 C-III（APOC3）', tech: 'siRNA', stage: '已上市',
  },
  {
    id: 'e53', date: '2026-12-18', type: '试验推进', level: '一般',
    title: '诺华 HDY015（QCZ484 + 英克司兰）双靶点 siRNA 联合 II 期研究招募中：一次给药兼顾降压与降脂',
    summary: '诺华临床试验登记页 2026 年 12 月 18 日更新显示，HDY015 II 期研究（NCT07610278，诺华编号 CHDY015A12201）处于招募状态。该研究为多中心、随机、双盲、析因设计，计划入组 120 名 18–75 岁原发性高血压合并高胆固醇血症参与者（诊室收缩压 ≥130 且 <175 mmHg、服用 0–2 种降压药，他汀稳定治疗下空腹 LDL-C ≥70 且 <190 mg/dL、甘油三酯 <400 mg/dL），2026 年 5 月 29 日启动，预计 2028 年 1 月 28 日完成。HDY015 为 QCZ484 与英克司兰的自由联合：QCZ484 是靶向肝脏血管紧张素原（AGT）mRNA 的 GalNAc-siRNA，英克司兰是靶向 PCSK9 的 siRNA；参与者在第 1 天随机接受联合、QCZ484 单用、英克司兰单用或安慰剂各一次，研究最长 12 个月，评价药效学、安全性和耐受性。QCZ484 首次人体研究（ESC 2026 摘要）显示，≥150 mg 剂量 AGT 抑制 >90% 且 >80% 抑制持续至第 24 周及以后，轻度高血压患者 24 小时动态收缩压最大降幅 >12 mmHg、效果持续至 6 个月。联合方案的疗效与安全性尚未确立，尚未公布关键结果。',
    source: '诺华临床试验登记页 NCT07610278（2026-12-18 更新）；QCZ484 首次人体研究 ESC 2026 摘要（2026-08-30）',
    sourceLinks: [
      { label: '诺华临床试验页 NCT07610278（2026-12-18 更新）', url: 'https://www.novartis.com/clinicaltrials/study/nct07610278' },
      { label: 'QCZ484 首次人体研究摘要（ESC 2026）', url: 'https://file1.dxycdn.com/p/s183/2026/0828/479/0270745060825823902.html' },
    ],
    drug: 'HDY015（QCZ484 + 英克司兰）', target: '血管紧张素原（AGT）+ PCSK9', tech: 'siRNA', stage: 'II期',
  },
  {
    id: 'e45', date: '2026-12-17', type: '指南更新', level: '重要',
    title: 'AHA/ASA 发布 2026 年自发性脑出血指南：急性期收缩压目标 130–140 mmHg，长期控制 <130/80 mmHg',
    summary: '美国心脏协会/美国卒中协会（AHA/ASA）2026 年 12 月 17 日在《卒中》（Stroke）发布《2026 年自发性脑出血管理指南》，替代 2022 版，覆盖院前评估、急性期治疗至二级预防。与血压管理直接相关的更新包括：建议医院建立标准化“Code ICH”集束化流程，急诊到达后 25 分钟内完成脑影像，60 分钟内给予首剂降压药、启动抗凝逆转并完成神经外科会诊；轻中度脑出血、症状发作 6 小时内且初始收缩压 140–220 mmHg 者，建议在开始治疗后 30–60 分钟内将收缩压降至 130–140 mmHg（I 类推荐，A 级证据），初始收缩压 >220 mmHg 者应更谨慎、缓慢降压，以免损害肾功能。急性期后长期血压控制在 130/80 mmHg 以下被认为合理（IIa 类推荐）；收缩压 130–160 mmHg 者推荐三联低剂量降压药单片复方以减少卒中复发（I 类推荐，B-R 级证据，依据 TRIDENT 试验）。指南同时指出脑出血后他汀的心血管获益与再出血风险平衡尚不确定（IIb 类推荐），抗栓治疗重启需个体化评估。该指南针对的是脑出血患者，不改变一般高血压人群的降压目标。',
    source: 'AHA/ASA 指南全文（Stroke，2026-12-17，DOI 10.1161/STR.0000000000000541）；AHA 新闻稿（2026-12-17）',
    sourceLinks: [
      { label: '指南全文（Stroke，2026-12-17）', url: 'https://www.ahajournals.org/doi/10.1161/STR.0000000000000541' },
      { label: 'AHA 新闻稿（2026-12-17）', url: 'https://markets.financialcontent.com/stocks/article/newmediawire-2026-12-17-new-stroke-guideline-calls-for-faster-diagnosis-coordinated-treatment-of-bleeding-strokes' },
    ],
    drug: '脑出血后血压管理', target: '血压管理', tech: '指南', stage: '已发布',
  },
  {
    id: 'e44', date: '2026-12-16', type: '结果公布', level: '重要',
    title: 'Enlicitide 联合瑞舒伐他汀 III 期 CORALreef Combination 达主要终点：各剂量组合降 LDL 均优于单药',
    summary: '默沙东 2026 年 12 月 16 日公布口服 PCSK9 抑制剂 enlicitide（商品名 Lipfendra，20 mg 每日一次）联合瑞舒伐他汀的 III 期 CORALreef Combination 研究（NCT07216482）顶线结果：996 名入组时未接受任何降脂治疗的高胆固醇血症成人（基线 LDL-C ≥100 mg/dL，筛选前至少 6 周未用降脂药），随机分入 enlicitide 联合瑞舒伐他汀 40 / 20 / 10 / 5 mg、对应剂量瑞舒伐他汀单药及 enlicitide 单药共 9 组。研究达到主要终点（第 8 周 LDL-C 较基线平均变化百分比）及全部关键次要终点；第 8 周时各剂量组合的 LDL-C 降幅均统计学显著且具临床意义地优于安慰剂，也优于 enlicitide 或瑞舒伐他汀任一单药。两药单用与联用的安全性与已知特征一致，未发现新的安全性信号。默沙东本次未披露各组具体降幅数值，称完整结果将在后续学术会议公布并提交监管机构，并计划在 III 期项目中评估 enlicitide 与瑞舒伐他汀的固定剂量复方（单片每日一次）。该药已于 2026 年 7 月获美国 FDA 批准单药（饮食与运动辅助）；心血管结局试验 CORALreef Outcomes（14,500 余人，已完成入组）仍在进行中，尚未公布关键结果，联合用药能否减少心血管事件尚待验证。',
    source: '默沙东公告（2026-12-16）；ClinicalTrials.gov NCT07216482',
    sourceLinks: [
      { label: '默沙东公告（2026-12-16）', url: 'https://www.merck.com/news/mercks-lipfendra-enlicitide-coadministered-with-rosuvastatin-met-all-primary-and-key-secondary-endpoints-in-phase-3-coralreef-combination-study-in-adults-with-hypercholesterolemia/' },
      { label: 'ClinicalTrials.gov NCT07216482', url: 'https://clinicaltrials.gov/study/NCT07216482' },
    ],
    drug: 'Enlicitide', target: 'PCSK9', tech: '口服小分子', stage: '已上市',
  },
  {
    id: 'e43', date: '2026-12-15', type: '试验推进', level: '一般',
    title: 'CIN-111（AGT 靶向长效 siRNA）获美国 FDA 临床试验批准，首次人体 I 期研究已开始给药',
    summary: 'CinRx Pharma 2026 年 12 月 15 日宣布成立 CinPressa Pharma 开发 CIN-111，并披露美国 FDA 已批准其新药临床试验申请（IND），首次人体 I 期研究已开始给药。CIN-111 为长效小干扰 RNA（siRNA），沉默肝脏血管紧张素原（AGT）表达，从源头减少肾素-血管紧张素-醛固酮系统（RAAS）底物，设计目标为每年给药 1–2 次；CinPressa 已获得该药中国以外地区独占许可。I 期为随机、安慰剂对照、单次剂量递增研究，纳入轻中度高血压成人，随访最长 48 周，观察血浆 AGT 与血压变化的持续时间。企业公告称起始（最低）剂量已见血浆 AGT 显著下降，提示靶点结合，但未披露具体数值、样本量与安全性数据；该药尚未获任何监管机构批准上市，降压效果与持续时间尚待后续剂量递增及更大规模研究验证。',
    source: 'CinRx / CinPressa 公告（2026-12-15，Business Wire）',
    sourceLinks: [
      { label: 'CinPressa 公告（2026-12-15）', url: 'https://www.cinpressa.com/news/2026-12-15-cinpressa-launch' },
      { label: 'Business Wire 公告原文（2026-12-15）', url: 'https://www.businesswire.com/news/home/20261215426893/en/CinRx-Pharma-Launches-CinPressa-Pharma-to-Develop-CIN-111-a-Long-Acting-Angiotensinogen-siRNA-and-Announces-FDA-IND-Clearance-and-First-in-Human-Dosing' },
    ],
    drug: 'CIN-111', target: '血管紧张素原（AGT）', tech: 'siRNA', stage: '早期在研',
  },
  {
    id: 'e40', date: '2026-12-10', type: '获批', level: '重要',
    title: 'Enlicitide（Lipfendra）获 EMA 人用药品委员会（CHMP）积极意见：有望成为欧盟首款每日一次口服 PCSK9 抑制剂',
    summary: '欧洲药品管理局（EMA）人用药品委员会（CHMP）2026 年 12 月 10 日通过积极意见，建议批准默沙东 enlicitide（商品名 Lipfendra，20 mg 薄膜衣片，每日一次口服）上市，作为饮食辅助降低原发性高胆固醇血症（杂合子家族性与非家族性）或混合型血脂异常成人的 LDL-C；适用情形为最大耐受剂量他汀仍未达 LDL-C 目标时与他汀（可加其他降脂药）联用，或他汀不耐受/禁忌者单用或与其他降脂药联用。CHMP 同日还对同成分的重复申请 Secorzio 给出积极意见。意见将提交欧洲委员会作最终上市许可决定，默沙东预计未来两个月内出结果；若获批，Lipfendra 将成为欧盟首款也是唯一一款每日一次口服 PCSK9 抑制剂。积极意见基于 CORALreef 项目三项 III期试验：CORALreef Lipids（2,904 人）24 周 LDL-C 较基线下降 57%、安慰剂组上升 3%；CORALreef HeFH（303 人）下降 58%、安慰剂组上升 3%，安慰剂校正降幅 59.4%；CORALreef AddOn（301 人）第 8 周较基线下降 64.6%，较贝派地酸、依折麦布及两药联用分别多降 56.7、36.0 与 28.1 个百分点。EMA 意见页称常见不良反应为腹泻与头晕（不常见）。该药已于 2026 年 7 月获美国 FDA 批准；心血管结局试验 CORALreef Outcomes（14,500 余人，已完成入组）仍在进行中，尚未公布关键结果。',
    source: 'EMA Lipfendra 药物页（CHMP 意见 2026-12-10，2026-12-11 首发）；默沙东公告（2026-12-11）',
    sourceLinks: [
      { label: 'EMA Lipfendra 药物页（CHMP 积极意见 2026-12-10）', url: 'https://www.ema.europa.eu/en/medicines/human/EPAR/lipfendra' },
      { label: '默沙东公告（2026-12-11）', url: 'https://www.merck.com/news/merck-receives-positive-eu-chmp-opinion-for-lipfendra-enlicitide-to-reduce-ldl-c-in-adults-with-primary-hypercholesterolemia-or-mixed-dyslipidemia/' },
      { label: 'EMA CHMP 2026 年 12 月会议要点', url: 'https://www.ema.europa.eu/en/news/meeting-highlights-committee-medicinal-products-human-use-chmp-7-10-december-2026' },
    ],
    drug: 'Enlicitide', target: 'PCSK9', tech: '口服小分子', stage: '已上市',
  },
  {
    id: 'e41', date: '2026-12-10', type: '指南更新', level: '重要',
    title: 'ACC/AHA 发布 2026 年心血管疾病一级预防指南：替代 2019 版，首次纳入儿童青少年预防',
    summary: '美国心脏病学会（ACC）与美国心脏协会（AHA）2026 年 12 月 10 日在《美国心脏病学会杂志》（JACC）与《循环》（Circulation）同步发布《2026 ACC/AHA 心血管疾病一级预防指南》，替代 2019 版，并获另外 7 个专业学会背书。核心转向是全生命周期预防：首次给出儿童青少年心血管预防指导（早期风险评估、危险因素筛查、高危状态识别与分年龄生活方式建议），并加强 75 岁以上老年人（结合衰弱与预期寿命共同决策）、性别特异性风险因素（所有成人应询问生殖与妊娠史，如子痫前期、妊娠期糖尿病、早产等；围绝经期与绝经期重新评估风险；更年期激素治疗不推荐仅为一级预防）等内容。与双高直接相关的新增或强化建议包括：每周至少 150 分钟中高强度有氧运动之外，新增每周至少 2 天抗阻训练，有助于改善血压与代谢健康；饮酒不应视为护心行为，少量饮酒也会升高血压；首次涉及大麻，建议避免频繁或规律使用；避免所有烟草与尼古丁产品（含电子烟）及二手烟暴露；饮食以蔬菜水果、豆类、坚果、鱼类、不饱和脂肪与少加工食物为主，限制钠与添加糖，可采用得舒（DASH）、地中海等多种模式；风险评估使用 PREVENT 方程估算 10 年与 30 年心血管事件风险，并结合家族史、血脂与生物标志物异常等风险增强因素，必要时以冠状动脉钙化扫描辅助决策；阿司匹林一级预防仍只选择性使用。指南同时把近年高血压、胆固醇/血脂与心肾代谢指南衔接为统一框架。',
    source: 'AHA / ACC 新闻稿（2026-12-10）；指南全文刊于 JACC 与 Circulation',
    sourceLinks: [
      { label: 'AHA / ACC 新闻稿（2026-12-10）', url: 'https://newsroom.heart.org/news/updated-accaha-guideline-emphasizes-primary-prevention-of-heart-disease-stroke-across-the-life-course' },
      { label: 'AHA 指南要点（Top Things to Know）', url: 'https://professional.heart.org/en/science-news/2026-guideline-on-the-primary-prevention-of-cardiovascular-disease/top-things-to-know' },
    ],
    drug: '心血管一级预防', target: '血压 / 血脂管理', tech: '指南', stage: '已发布',
  },
  {
    id: 'e42', date: '2026-12-08', type: '试验推进', level: '一般',
    title: '悦康药业 YKYY029（AGT 靶向 siRNA）新增慢性肾脏病适应症获 NMPA 临床试验批准',
    summary: '悦康药业 2026 年 12 月 8 日公告，子公司北京悦康科创与杭州天龙近日获得国家药品监督管理局（NMPA）核准签发的《药物临床试验批准通知书》，YKYY029 注射液新增用于治疗慢性肾脏病。YKYY029 是自主开发的靶向血管紧张素原（AGT）基因的 siRNA 药物，具有全新序列并采用公司自主研发的 siRNA 序列修饰模板，公司享有全球独占权益；通过从上游抑制 AGT 表达，有望降低 RAAS 过度激活介导的肾脏损伤。临床前研究显示其可高效、持久抑制肝脏 hAGT mRNA 与蛋白水平，显著降低血压与尿白蛋白/肌酐比值；人体安全性与有效性尚需临床试验验证。该药此前已获得 NMPA 与美国 FDA 高血压适应症临床试验批准，本次为适应症拓展；临床试验批准不等于上市批准，尚未公布关键结果。',
    source: '悦康药业公告（2026-12-08）',
    sourceLinks: [
      { label: '悦康药业公告（2026-12-08）· 新浪财经转载', url: 'https://finance.sina.com.cn/stock/bxjj/2026-12-08/doc-inkcmkmi3016698.shtml' },
    ],
    drug: 'YKYY029', target: 'AGT', tech: 'siRNA', stage: '早期在研',
  },
  {
    id: 'e34', date: '2026-12-04', type: '试验推进', level: '一般',
    title: 'Lerodalcibep（乐瑞泊®）预充式自动注射器上市申请获中国 NMPA 受理',
    summary: '云顶新耀宣布，中国 NMPA 已受理第三代 PCSK9 抑制剂 lerodalcibep（商品名 LEROCHOL®，乐瑞泊®）预充式自动注射器的生物制品上市许可申请（BLA），用于成人高胆固醇血症（含杂合子型家族性高胆固醇血症 HeFH），作为饮食与运动的辅助降低 LDL-C。预灌封注射器版 BLA 已于 2026 年 6 月获 NMPA 受理，本次申报旨在增加自动注射器给药选择。Lerodalcibep 为每月一次 300 mg 皮下注射，可在 25°C 以下室温保存最长 3 个月；全球及中国临床研究显示 LDL-C 降幅持续 ≥60%，自动注射器子研究中最多 12 剂后末次访视 LDL-C 较原始基线平均降低 65.4%。该药已于 2025 年 12 月 12 日获美国 FDA 批准，自动注射器于 2026 年 8 月获 FDA 批准；欧洲与中国审评进行中。受理进入审评不等于获批。',
    source: '云顶新耀公告（2026-12-04）',
    sourceLinks: [
      { label: '云顶新耀公告（2026-12-04）· 官网', url: 'https://www.everestmedicines.com/news/everest-medicines-announces-china-nmpa/0e0bb668-6f7b-4ca7-bff3-20fe380ed3af' },
    ],
    drug: 'Lerodalcibep', target: 'PCSK9', tech: '融合蛋白', stage: '已上市',
  },
  {
    id: 'e35', date: '2026-12-04', type: '获批', level: '一般',
    title: '贝派地酸/依折麦布复方 NEXLIZET 获加拿大卫生部批准',
    summary: 'HLS Therapeutics 宣布，加拿大卫生部已发出合规通知（Notice of Compliance），批准 NEXLIZET（贝派地酸加依折麦布，每日一次单片复方）在加拿大上市，获批两个适应证：作为饮食辅助降低高脂血症成人 LDL-C，以及降低心血管事件风险升高成人的主要不良心血管事件（心血管死亡、心梗、卒中或冠脉血运重建）风险。两种适应证均可与他汀联用（可耐受时），或在不能服用他汀者中单药使用，可联用或不联用 PCSK9 抑制剂。III期试验中，在最大耐受他汀治疗的高危患者中，该复方较安慰剂降低 LDL-C 约 38%。加拿大商业上市计划于 2027 年上半年启动。',
    source: 'HLS Therapeutics 公告（2026-12-04）· CNW',
    sourceLinks: [
      { label: 'HLS Therapeutics 公告（2026-12-04）· CNW', url: 'https://stockhouse.com/news/press-releases/2026/12/04/hls-therapeutics-announces-health-canada-approval-of-nexlizet-xae-for-the' },
    ],
    drug: '贝派地酸', target: 'ACL', tech: '小分子', stage: '已上市',
  },
  {
    id: 'e36', date: '2026-12-01', type: '指南更新', level: '重要',
    title: 'ACC 发布 2026 年难治性高血压专家共识决策路径（ECDP）',
    summary: '美国心脏病学会（ACC）发布 2026 年专家共识决策路径（Expert Consensus Decision Pathway，ECDP）《Optimizing Blood Pressure Care in Patients With Resistant Hypertension》，填补 2025 年 AHA/ACC 多学会高血压指南未覆盖的落地实施空白。文件由 Leslie L. Davis 任主席、Eugene Yang 任副主席，提出五问框架：如何在不同场景准确一致地测量血压；如何定义、诊断与鉴别难治性高血压；非药物、药物与器械治疗的阶梯方案；照护团队如何演进以管理复杂患者；新技术在血压管理中的角色。文件强调按血压阈值与患者反应及时升级治疗，通过简化方案、单片复方与团队照护应对治疗惰性与用药不依从，并涵盖社会障碍、多学科协作、共同决策，以及肾去神经术、可穿戴设备与远程监测等新兴选项。全文刊于 JACC。',
    source: 'ACC 官网临床指导更新（2026-12-01）',
    sourceLinks: [
      { label: 'ACC 官网（2026-12-01）', url: 'https://www.acc.org/latest-in-cardiology/articles/2026/12/01/01/new-in-clinical-guidance' },
    ],
    drug: '难治性高血压管理', target: '血压管理', tech: '指南', stage: '已发布',
  },
  {
    id: 'e31', date: '2026-11-30', type: '获批', level: '一般',
    title: '美敦力 Symplicity Spyral+ 获 FDA 批准：首款桡动脉入路肾去神经术导管',
    summary: '美敦力宣布，美国 FDA 批准 Symplicity Spyral+ 肾去神经术（RDN）导管上市，这是美国首款专为桡动脉入路设计的肾去神经术导管，配合 Symplicity Spyral 系统用于未控制高血压患者。Spyral+ 让医生可经手腕桡动脉（而非传统的股动脉）完成肾去神经术：导管加长至 156 cm，近端采用更柔韧的镍钛合金轴，以适应从手腕到达肾动脉的路径；桡动脉入路在介入操作中通常伴随更少的穿刺部位并发症、更舒适和更快的恢复。此次获批未报告 Spyral+ 自身的新临床结局数据，降压证据仍来自 SPYRAL HTN 临床项目（入组 5,000 余人）。原版 Symplicity Spyral 系统于 2023 年 11 月获 FDA 批准。',
    source: '美敦力公告（2026-11-30）',
    sourceLinks: [
      { label: '美敦力公告（2026-11-30）· PR Newswire', url: 'https://www.prnewswire.com/news-releases/medtronic-announces-fda-approval-for-symplicity-spyral-renal-denervation-catheter-optimized-for-radial-access-for-patients-with-uncontrolled-hypertension-302953043.html' },
    ],
    drug: '肾去神经术', target: '肾交感神经', tech: '器械', stage: '已上市',
  },
  {
    id: 'e21', date: '2026-11-26', type: '获批', level: '重大',
    title: 'Obicetrapib 获英国 MHRA 批准上市：口服 CETP 抑制剂单药与复方双双获批',
    summary: '英国药品和健康产品管理局（MHRA）2026 年 11 月 26 日批准 obicetrapib 单药（Ubeslo，每日一次口服片剂）与 obicetrapib 加依折麦布复方（Evlarco）上市，用于原发性高胆固醇血症或混合型血脂异常成人患者，适用于现有降脂治疗仍未达标者。单药获批基于两项 52 周随机双盲安慰剂对照试验，安慰剂校正 LDL-C 降幅分别为 36% 与 33%，第 4 周即达最大降幅；复方获批基于一项 407 例患者的随机对照试验。此前欧盟委员会已于 2026 年 9 月 21 日批准两款产品上市，为全球首批。心血管结局试验 PREVAIL 仍在进行中，尚未公布关键结果。',
    source: '英国 MHRA 公告（2026-11-26）；欧盟委员会批准公告（2026-09-21）',
    sourceLinks: [
      { label: '英国 MHRA 批准公告（2026-11-26）· GOV.UK', url: 'https://www.gov.uk/government/news/mhra-authorises-obicetrapib-and-ezetimibe-for-adults-with-high-cholesterol-when-current-treatments-are-insufficient' },
      { label: '欧盟委员会批准公告（2026-09-21）· GlobeNewswire', url: 'https://www.prnewswire.com/news-releases/menarini-group-and-newamsterdam-pharma-receive-european-commission-approval-for-ubeslo-obicetrapib-monotherapy-and-evlarco-obicetrapib-plus-ezetimibe-fixed-dose-combination-302884871.html' },
    ],
    drug: 'Obicetrapib', target: 'CETP', tech: '小分子', stage: '已上市',
  },
  {
    id: 'e47', date: '2026-11-24', type: '试验推进', level: '重要',
    title: 'Laroprovstat/瑞舒伐他汀复方心血管结局试验 reAZURE-AMI 登记：计划入组 10,000 名急性心梗患者',
    summary: '阿斯利康口服小分子 PCSK9 抑制剂 laroprovstat（原名 AZD0780）与瑞舒伐他汀固定剂量复方的 III 期心血管结局试验 reAZURE-AMI 于 2026 年 11 月 24 日在 ClinicalTrials.gov 首次登记（NCT07956039）：计划入组 10,000 名急性心肌梗死住院患者，随机接受每日一次口服复方或常规降脂治疗，主要终点为首次 MACE-PLUS 事件（心血管死亡、心梗、缺血性卒中、急性下肢缺血、血管性大截肢或紧急动脉血运重建）的时间，随访最长约 46 个月；登记时状态为尚未招募，预计主要完成时间为 2030 年 11 月。Laroprovstat 与 enlicitide 机制不同：enlicitide 为大环肽，竞争性阻断 PCSK9 与 LDL 受体结合；laroprovstat 为小分子，抑制 PCSK9 介导的 LDL 受体溶酶体转运降解，且无进食限制。II 期 PURSUIT 试验（428 人，NCT06173570）中，30 mg 每日一次在中高强度他汀基础上 12 周 LDL-C 安慰剂校正降幅 50.7%，84% 达到 LDL-C <70 mg/dL（安慰剂 13%）。单药 AZURE-LDL / AZURE-HeFH 与复方 reAZURE-PLUS / reAZURE-NAIVE 等 III 期试验亦在进行中，阿斯利康预计首批 III 期数据 2027 年上半年公布；该药尚未获批，能否减少心血管事件尚待 reAZURE-AMI 验证。',
    source: 'ClinicalTrials.gov NCT07956039（2026-11-24 首次登记）；PURSUIT 试验（JACC 2025）；阿斯利康 2026 年三季度业绩材料（2026-10-30）',
    sourceLinks: [
      { label: 'ClinicalTrials.gov NCT07956039（reAZURE-AMI）', url: 'https://clinicaltrials.gov/study/NCT07956039' },
      { label: 'PURSUIT 试验（JACC 2025）', url: 'https://www.sciencedirect.com/science/article/pii/S0735109725059078' },
    ],
    drug: 'Laroprovstat', target: 'PCSK9', tech: '口服小分子', stage: 'III期进行中',
  },
  {
    id: 'e20', date: '2026-11-23', type: '结果公布', level: '重大',
    title: '英克司兰 ORION-4 III期试验达到主要终点：首个 siRNA 疗法的心血管结局证据',
    summary: '诺华宣布，英克司兰（Leqvio）心血管结局试验 ORION-4 达到主要终点：在标准降脂治疗基础上加用英克司兰，主要心血管事件（MACE，包括冠心病死亡、心梗、致死或非致死缺血性卒中、紧急冠脉血运重建）风险较安慰剂组出现统计学显著且有临床意义的降低，入组 16,000 余名已确诊动脉粥样硬化性心血管疾病患者。这是首个 siRNA 疗法的心血管结局证据。本次仅公布 topline 结果，未披露具体风险比等数值，完整数据计划 2027 年上半年发表；另一项结局试验 VICTORION-2 PREVENT 也预计 2027 年出结果。',
    source: '诺华公告（2026-11-23）；ClinicalTrials.gov NCT03705234',
    sourceLinks: [
      { label: '诺华公告（2026-11-23）· GlobeNewswire', url: 'https://www.globenewswire.com/news-release/2026/11/23/3408011/0/en/twice-yearly-leqvio-inclisiran-reduced-cardiovascular-event-risk-in-first-outcomes-study-of-an-sirna-therapy-in-ascvd.html' },
      { label: 'ClinicalTrials.gov NCT03705234', url: 'https://clinicaltrials.gov/study/NCT03705234' },
    ],
    drug: '英克司兰', target: 'PCSK9', tech: 'siRNA', stage: '已上市',
  },
  {
    id: 'e18', date: '2026-11-18', type: '试验推进', level: '一般',
    title: 'Scribe 在 AHA 2026 公布 STX-1150 / STX-1200 临床前数据：单次给药降脂效果持续两年',
    summary: 'Scribe Therapeutics 在 AHA 2026 年会公布 STX-1150 与 STX-1200 的临床前数据：STX-1150（CRISPR 表观遗传沉默疗法，靶向 PCSK9）在非人灵长类动物中单次给药后 LDL-C 降幅最高达 68%，治疗相关剂量下降幅超过 50% 并持续至少两年，且不改变 DNA 序列；STX-1200（CRISPR-CasX 基因编辑疗法，靶向 LPA 基因）单次给药后肝脏 LPA 编辑率超过 80%，血浆 Apo(a) 下降超过 95%。STX-1150 已进入 I 期临床试验，首批临床数据预计 2027 年上半年公布。',
    source: 'Scribe Therapeutics 公告（2026-11-18）；AHA 2026 年会',
    sourceLinks: [
      { label: 'Scribe 公告（2026-11-18）· GlobeNewswire', url: 'https://rss.globenewswire.com/news-release/2026/11/18/3405586/0/en/scribe-therapeutics-presents-new-data-advancing-the-potential-of-ultra-long-acting-genetic-medicines-for-cardiovascular-disease-at-aha-scientific-sessions-2026.html' },
    ],
    drug: 'STX-1150 / STX-1200', target: 'PCSK9 / LPA', tech: '基因编辑', stage: '早期在研',
  },
  {
    id: 'e19', date: '2026-11-18', type: '结果公布', level: '一般',
    title: 'Lp(a) 降低疗法网状 Meta 分析发表：siRNA 类药物降幅最大',
    summary: '发表于《内分泌学前沿》（Frontiers in Endocrinology）的系统评价与网状 Meta 分析纳入 83 项随机对照试验、46,984 名受试者，比较各类 Lp(a) 降低疗法的生化降幅：olpasiran 平均降幅最大（-92.06 个百分点），其次为 muvalaplin（-61.49）与 pelacarsen（-54.15）。作者提醒，证据确定性多为低或极低，且该分析只比较生化指标降幅，不回答心血管事件获益。',
    source: 'Zhao 等，Frontiers in Endocrinology（2026-11-18），DOI 10.3389/fendo.2026.1960814',
    sourceLinks: [
      { label: '网状 Meta 分析全文 · Frontiers', url: 'https://www.frontiersin.org/journals/endocrinology/articles/10.3389/fendo.2026.1960814/full' },
    ],
    drug: '—', target: 'Lp(a)', tech: '—', stage: '—',
  },
  {
    id: 'e27', date: '2026-11-17', type: '获批', level: '重大',
    title: 'Olezarsen（Tryngolza）获欧盟批准用于重度高甘油三酯血症：首个针对该人群的 RNA 靶向疗法',
    summary: '欧洲委员会批准 Ionis 的 olezarsen（商品名 Tryngolza）用于成人重度高甘油三酯血症（空腹甘油三酯 ≥880 mg/dL），作为饮食辅助与联合降脂治疗，适用于急性胰腺炎高风险人群；此前 10 月已获 CHMP 积极意见。这是欧盟首个获批用于该人群的 RNA 靶向疗法。批准基于两项 III期试验 CORE（NCT05079919）与 CORE2（NCT05552326），共 1,061 名重度高甘油三酯血症患者：6 个月时空腹甘油三酯安慰剂校正降幅为 49.2–72.2 个百分点（按剂量与试验不同），急性胰腺炎发生率低于安慰剂（率比 0.15）。美国 FDA 已于 2026 年 6 月批准其用于空腹甘油三酯 ≥500 mg/dL 的重度高甘油三酯血症成人；该药此前已获批用于家族性乳糜微粒血症综合征（FCS）。',
    source: 'Ionis 公告（2026-11-17）；CORE / CORE2 试验（NEJM 2026）',
    sourceLinks: [
      { label: 'Ionis 公告（2026-11-17）· 欧盟批准', url: 'https://ir.ionis.com/news-releases/news-release-details/tryngolzatm-olezarsen-approved-eu-severe-hypertriglyceridemia' },
      { label: 'CORE / CORE2（NEJM 2026）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/41211918/' },
      { label: 'ClinicalTrials.gov NCT05079919', url: 'https://clinicaltrials.gov/study/NCT05079919' },
    ],
    drug: 'Olezarsen', target: 'APOC3', tech: '反义寡核苷酸', stage: '已上市',
  },
  {
    id: 'e2', date: '2026-11-16', type: '获批', level: '重大',
    title: 'Baxdrostat 获欧洲药品管理局人用药品委员会（CHMP）积极意见',
    summary: '基于 BaxHTN 与 Bax24 两项 III期试验，CHMP 建议批准 baxdrostat（商品名 Baxfendy）用于成人高血压治疗。BaxHTN 中 2 mg 组 12 周诊室收缩压较基线下降 15.7 mmHg；Bax24 中 24 小时动态收缩压较基线下降 16.6 mmHg。',
    source: '阿斯利康公告（2026-11-16）；BaxHTN 试验（NEJM 2025）',
    sourceLinks: [
      { label: 'EMA Baxfendy 药品页', url: 'https://www.ema.europa.eu/en/medicines/human/EPAR/baxfendy' },
      { label: 'BaxHTN（NEJM 2025）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/40888730/' },
    ],
    drug: 'Baxdrostat', target: 'CYP11B2', tech: '小分子', stage: '已上市',
  },
  {
    id: 'e24', date: '2026-11-12', type: '获批', level: '重大',
    title: '芮弗西拜单抗获 NMPA 批准：中国首个自主研发的 ANGPTL3 单抗',
    summary: '国家药监局通过优先审评程序批准恒瑞医药子公司北京盛迪申报的芮弗西拜单抗注射液（Rivocibart，SHR-1918，商品名艾轻达）上市，可与低脂饮食和其他降脂药物合用，用于治疗成人和 12 岁及以上青少年的纯合子家族性高胆固醇血症（HoFH），降低 LDL-C。这是国内首个自主研发获批的 ANGPTL3 单抗，采用每 4 周一次 600 mg 皮下注射（预充式自动注射笔），作用不依赖 LDL 受体。III期 SHR-1918-301 研究（54 例 HoFH 患者，ESC 2026 年会 LBA 公布）：12 周时 LDL-C 较基线下降 58.8%，安慰剂组上升 5.5%，组间差异 -64.2 个百分点（P<0.0001）。',
    source: '恒瑞医药港交所公告（2026-11-12）；NMPA 批准公告（2026-11-12）；ClinicalTrials.gov NCT06723652',
    sourceLinks: [
      { label: '恒瑞医药公告（2026-11-12）· 港交所', url: 'https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1112/2026111200628.pdf' },
      { label: 'NMPA 批准公告（2026-11-12）', url: 'https://www.nmpa.gov.cn/zhuanti/cxylqx/cxypxx/20261112141638109.html' },
      { label: 'ClinicalTrials.gov NCT06723652', url: 'https://clinicaltrials.gov/study/NCT06723652' },
    ],
    drug: '芮弗西拜单抗', target: 'ANGPTL3', tech: '单克隆抗体', stage: '已上市',
  },
  {
    id: 'e22', date: '2026-11-09', type: '结果公布', level: '重要',
    title: 'MAR001（ANGPTL4 抗体）TYDAL-TIMI 78 IIb 期结果发表于 NEJM：12 周甘油三酯安慰剂校正降幅 39.1%–45.3%',
    summary: 'Marea Therapeutics 的首创 ANGPTL4 单抗 MAR001 在 IIb 期 TYDAL-TIMI 78 Part A 中达到主要终点：235 名高甘油三酯血症成人（中位基线甘油三酯 249.5 mg/dL）随机接受 MAR001 300、450 或 900 mg（每 4 周皮下注射）或安慰剂，12 周时空腹甘油三酯安慰剂校正降幅分别为 -39.1、-40.5、-45.3 个百分点（P<0.001）；基线 ≥300 mg/dL 亚组降幅最高 57.2%，基线 ≥500 mg/dL 组较基线降幅最高 72.2%，效果持续至 24 周。安全性总体良好：MAR001 组不良事件 69%，安慰剂组 78%，未见 HbA1c 恶化、无胰腺炎病例。结果在 AHA 2026 年会以 late-breaker 公布并同步发表于 NEJM。针对重度高甘油三酯血症的 Part B 已开始入组。',
    source: 'O’Donoghue 等，NEJM 2026-11-09，DOI 10.1056/NEJMoa2612463；Marea Therapeutics 公告（2026-11-09）；ClinicalTrials.gov NCT07028749',
    sourceLinks: [
      { label: 'TYDAL-TIMI 78（NEJM 2026）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/43002172/' },
      { label: 'TYDAL-TIMI 78（NEJM 2026）· NEJM', url: 'https://www.nejm.org/doi/abs/10.1056/NEJMoa2612463' },
      { label: 'ClinicalTrials.gov NCT07028749', url: 'https://clinicaltrials.gov/study/NCT07028749' },
    ],
    drug: 'MAR001', target: 'ANGPTL4', tech: '单克隆抗体', stage: 'II期',
  },
  {
    id: 'e17', date: '2026-11-08', type: '结果公布', level: '重要',
    title: '信达 Tafolecimab（SINTBILO）CREDIT-5 III期达主要终点：单药 12 周 LDL-C 降幅超 60%',
    summary: '信达生物宣布，PCSK9 单抗 tafolecimab（商品名 SINTBILO）作为一线单药治疗的 III期 CREDIT-5 试验达到主要终点：198 名中国非家族性高胆固醇血症与混合型血脂异常患者中，12 周时 LDL-C 较基线下降 65.19%（150 mg 每两周）与 64.01%（450 mg 每四周），安慰剂组分别为 -6.61% 与 -4.31%；非 HDL-C、ApoB 与 Lp(a) 亦显著下降，Lp(a) 降幅近 50%。信达计划近期向 NMPA 提交新适应症申请。',
    source: '信达生物公告（2026-11-08），PRNewswire',
    sourceLinks: [
      { label: '信达生物公告（2026-11-08）· PRNewswire', url: 'https://www.prnewswire.com/news-releases/innovent-announces-phase-3-credit-5-study-met-primary-endpoint-sintbilo-tafolecimab-injection-as-first-line-monotherapy-treatment-for-hyperlipidemia-demonstrated-potent-lipid-lowering-efficacy-302932681.html' },
    ],
    drug: 'Tafolecimab', target: 'PCSK9', tech: '单克隆抗体', stage: 'III期完成',
  },
  {
    id: 'e25', date: '2026-11-08', type: '结果公布', level: '重要',
    title: 'Lorundrostat Transform-HTN 延长试验 48 周结果：降压效果持续，56% 患者收缩压达标',
    summary: 'Mineralys 在 AHA 2026 年会 late-breaker 专场公布 Transform-HTN 开放标签延长试验结果：632 名由 Launch-HTN III期试验转入的未控制/难治性高血压患者接受 lorundrostat 长期治疗，48 周时自动诊室收缩压较 Launch-HTN 基线下降 17.8 mmHg（n=504，P<0.0001），56.0% 的患者收缩压降至 130 mmHg 以下；92% 的患者完成 48 周随访，严重不良事件发生率 4.3%，未出现超出 Launch-HTN 的新安全性信号。这是迄今规模最大的醛固酮合成酶抑制剂长期高血压试验。美国 FDA 正在审评 lorundrostat 的新药申请，PDUFA 目标日期为 2026 年 12 月 22 日。',
    source: 'Mineralys 公告（2026-11-08）；AHA 2026 年会 late-breaker；ClinicalTrials.gov NCT05968430',
    sourceLinks: [
      { label: 'Mineralys 公告（2026-11-08）· GlobeNewswire', url: 'https://www.morningstar.com/news/globe-newswire/9872602/mineralys-therapeutics-presents-new-late-breaking-data-from-transform-htn-open-label-extension-trial-of-lorundrostat-in-hypertension-at-aha-scientific-sessions-2026' },
      { label: 'Launch-HTN（JAMA 2025）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/40587141/' },
      { label: 'ClinicalTrials.gov NCT05968430', url: 'https://clinicaltrials.gov/study/NCT05968430' },
    ],
    drug: 'Lorundrostat', target: 'CYP11B2', tech: '小分子', stage: 'III期完成',
  },
  {
    id: 'e1', date: '2026-11-07', type: '失败/未达终点', level: '重大',
    title: 'Pelacarsen 的 Lp(a)HORIZON III期试验未达到主要心血管终点',
    summary: '8,323 名已确诊心血管疾病且 Lp(a) 升高的患者中，pelacarsen 组主要终点发生率 12.3%，安慰剂组 12.1%，风险比 HR 1.02，未达统计学意义；尽管 Lp(a) 下降约 78%，心血管事件并未减少。诺华随后宣布终止 pelacarsen 的动脉粥样硬化性心血管疾病开发项目。这一结果并未否定 Lp(a) 本身的致病作用，后续 siRNA 药物的结局试验仍在进行中。',
    source: 'Lp(a)HORIZON 试验，2026 年 AHA 大会公布并发表于 NEJM；ClinicalTrials.gov NCT04023552',
    sourceLinks: [
      { label: 'Lp(a)HORIZON（NEJM 2026）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/43001734/' },
      { label: 'ClinicalTrials.gov NCT04023552', url: 'https://clinicaltrials.gov/study/NCT04023552' },
    ],
    drug: 'Pelacarsen', target: 'Lp(a)', tech: '反义寡核苷酸', stage: 'III期完成',
  },
  {
    id: 'e38', date: '2026-11-07', type: '结果公布', level: '重要',
    title: 'ARO-DIMER-PA 双靶点 siRNA I 期结果在 AHA 2026 公布：单次给药 LDL-C 降幅最高 65%、甘油三酯降幅最高 78%',
    summary: '克利夫兰诊所与 Arrowhead 在 AHA 2026 年会 late-breaker 专场公布首个双功能 siRNA 疗法 ARO-DIMER-PA 的首次人体试验结果：I/IIa 期 ARO-DIMER-PA-1001 单剂量递增部分（31 名混合型高脂血症成人，甘油三酯 150–499 mg/dL）中，单次皮下注射 25–400 mg 后，PCSK9 平均下降 50%–89%、APOC3 下降 43%–95%，LDL-C 平均下降 26%–65%，甘油三酯中位下降 56%–78%，ApoB 下降 32%–66%、残余胆固醇下降 52%–73%。这是首次有单个 siRNA 分子同时沉默 PCSK9 与 APOC3 两个基因的临床数据，现有 siRNA 降脂药各只针对其中一个靶点。总体耐受良好，未报告严重不良事件，最常见不良事件为注射部位红斑；最高剂量 400 mg 组不良事件较多。多剂量递增部分正在进行中，以确定关键试验的给药剂量与间隔；尚无心血管结局数据。',
    source: 'Cleveland Clinic ConsultQD（AHA 2026 年会）；Arrowhead 公告；ClinicalTrials.gov NCT07223658',
    sourceLinks: [
      { label: 'Cleveland Clinic ConsultQD（AHA 2026）', url: 'https://consultqd.clevelandclinic.org/one-sirna-can-lower-both-ldl-c-and-triglycerides' },
      { label: 'ClinicalTrials.gov NCT07223658', url: 'https://clinicaltrials.gov/study/NCT07223658' },
    ],
    drug: 'ARO-DIMER-PA', target: 'PCSK9 + APOC3', tech: 'siRNA', stage: '早期在研',
  },
  {
    id: 'e23', date: '2026-11-06', type: '结果公布', level: '重要',
    title: 'Baxdrostat 延长治疗后停药仍持续缓解：14 例原发性醛固酮增多症患者随访两年血压仍低',
    summary: '《新英格兰医学杂志》发表通讯：14 例原发性醛固酮增多症患者在美国 8 个中心接受醛固酮合成酶抑制剂 baxdrostat 延长治疗（6–12 个月）后停药，随访最长 2 年，醛固酮过量分泌的主要标志物仍比治疗前低 99%，收缩压平均低 25 mmHg，近四分之一的患者停用全部降压药且血压恢复正常。作者提示，延长抑制醛固酮合成可能通过清除过度分泌醛固酮的肾上腺细胞实现持续缓解，但这只是机制假说，尚未证实。本研究为小样本观察性随访，非随机对照试验，作者本人也强调结论需谨慎；更大规模的前瞻性 ELIXIR 试验正在开展，以验证有限疗程能否带来持久缓解。',
    source: 'Brown 等，NEJM（2026-11-06 在线发表），PMID 43001732，DOI 10.1056/NEJMc2611265；伦敦玛丽女王大学新闻稿（2026-11-09）',
    sourceLinks: [
      { label: 'NEJM 通讯（2026）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/43001732/' },
      { label: '伦敦玛丽女王大学新闻稿（2026-11-09）', url: 'https://www.qmul.ac.uk/whri/latest-news/2026/items/new-treatment-may-cure-common-hormonal-cause-of-high-blood-pressure.php' },
    ],
    drug: 'Baxdrostat', target: 'CYP11B2', tech: '小分子', stage: '已上市',
  },
  {
    id: 'e29', date: '2026-11-06', type: '结果公布', level: '重要',
    title: 'Enlicitide 在 AHA 2026 公布长期数据：降 LDL 效果持续两年，各风险分层均有效',
    summary: '默沙东在 AHA 2026 年会（11 月 6–9 日，芝加哥）公布 enlicitide 两项新分析：①CORALreef Extension 开放标签延长研究中期分析，2,774 名完成原试验的患者继续每日口服 20 mg，LDL-C 降幅持续至 104 周（延长研究第 8 周较原试验基线下降 57.5%，非 HDL-C -51.5%、apoB -49.8%、Lp(a) 中位 -27.5%），因不良事件停药率 1.6%，无药物相关严重不良事件；②CORALreef Lipids 的 PREVENT 风险分层分析，843 名无心血管病史受试者按 10 年风险分组后，24 周安慰剂校正 LDL-C 降幅为 57%–63%，各风险组均有更多患者 LDL-C 降至 70 mg/dL 以下。两项均为会议摘要，尚未经同行评审发表；延长研究为单臂开放标签、无对照组，且摘要图显示持续用药者平均降幅由早期的约 65% 收窄至 104 周时的约 50%。心血管结局试验 CORALreef Outcomes 仍在进行中。',
    source: 'AHA 2026 年会摘要（Ballantyne 等，CORALreef Extension；Navar 等，PREVENT 风险分层分析）；ClinicalTrials.gov NCT06492291',
    sourceLinks: [
      { label: 'AJMC 报道（2026-11-02）', url: 'https://www.ajmc.com/view/enlicitide-ldl-c-lowering-holds-across-risk-levels-up-to-2-years' },
      { label: 'HCPLive 报道（2026-11-21）', url: 'https://www.hcplive.com/view/coralreef-extension-enlicitide-sustains-ldl-c-reductions-in-interim-analysis-of-ole' },
      { label: 'ClinicalTrials.gov NCT06492291', url: 'https://clinicaltrials.gov/study/NCT06492291' },
    ],
    drug: 'Enlicitide', target: 'PCSK9', tech: '口服小分子', stage: '已上市',
  },
  {
    id: 'e16', date: '2026-11-03', type: '结果公布', level: '重要',
    title: 'SPYRAL AFFIRM 真实世界研究 6 个月结果公布：肾去神经术诊室收缩压下降 18.2 mmHg',
    summary: '美敦力在 TCT 2026 年会公布 SPYRAL AFFIRM 上市后研究 6 个月主要终点结果：美国主要终点队列 594 名未控制高血压患者接受 Symplicity Spyral 肾去神经术后，诊室收缩压较基线下降 18.2 mmHg，家庭血压下降 9.4 mmHg，24 小时动态血压下降 9.7 mmHg，降压药数量未增加；86.1% 的患者获得临床获益。同期 FDA 批准更新 Symplicity Spyral 标签，新增单纯收缩期高血压、3b 期以下慢性肾病与 2 型糖尿病患者的数据。',
    source: '美敦力公告（2026-11-03）；TCT 2026 年会；同期发表于 Circulation: Cardiovascular Interventions',
    sourceLinks: [
      { label: '美敦力公告（2026-11-03）', url: 'https://news.medtronic.com/2026-11-03-TCT26-Medtronic-Symplicity-blood-pressure-procedure-shows-significant-blood-pressure-drops-in-SPYRAL-AFFIRM-real-world-study' },
      { label: 'Healio 报道（2026-11-17）', url: 'https://www.healio.com/news/cardiology/20261117/radiofrequency-renal-denervation-safe-effective-in-largest-us-trial' },
    ],
    drug: '肾去神经术', target: '肾交感神经', tech: '器械', stage: '已上市',
  },
  {
    id: 'e21', date: '2026-10-24', type: '指南更新', level: '重要',
    title: '2026 年 ISH 全球高血压实践指南发布：标准化家庭血压监测成为诊断与管理的主要方法',
    summary: '国际高血压学会（ISH）发布 2026 年全球高血压实践指南（上版为 2020 年），10 月 24 日在迪拜 ISH 年会上发布，刊于《Journal of Hypertension》。核心变化：①沿用“基本（Essential）/优化（Optimal）”两档 care：基本目标 <140/90 mmHg，优化目标 <130/80 mmHg，且优化目标适用人群扩大到更多老年人（按虚弱程度与耐受个体化）；②“高正常”改称“血压升高（Elevated BP）”，定义为诊室 130–139/80–89 mmHg，舒张压 80–84 也纳入；确诊的血压升高者优化档建议多数启动药物治疗（低危者先生活方式干预 3 个月，仍高则用药），诊断阈值仍为 140/90 mmHg；③标准化家庭血压监测（sHBPM）成为优化档诊断与管理的主要方法，3–7 天、早晚各测 2 次、至少 12 个读数、去掉第 1 天后取平均，家庭平均 ≥135/85 mmHg 即高血压，随意测量的诊室/家庭读数不应用于诊断，无袖带设备不推荐用于临床决策；④新增醛固酮合成酶抑制剂等新药类别推荐，特定患者可考虑肾去神经术；⑤抗高血压治疗不依从正式列为可改变的心血管危险因素；⑥配套发布 ISH OnTheGo AI 应用与 1 年全球推广计划。',
    source: 'ISH 官网（2026 年指南发布）；《Journal of Hypertension》2026 年 ISH 全球高血压实践指南，DOI 10.1097/HJH.0000000000004451',
    sourceLinks: [
      { label: 'ISH 官网 · 2026 年指南发布', url: 'https://ish-world.com/latest-news-and-updates/ish-publishes-new-global-hypertension-practice-guidelines' },
      { label: '2026 ISH 指南 · Journal of Hypertension', url: 'https://www.ovid.com/jnls/jhypertension/fulltext/10.1097/hjh.0000000000004451~2026-international-society-of-hypertension-global' },
    ],
    drug: '—', target: '高血压管理', tech: '—', stage: '—',
  },
  {
    id: 'e28', date: '2026-10-09', type: '获批', level: '重大',
    title: '依洛尤单抗（Repatha）获 FDA 扩大适应证：首次覆盖无心梗/卒中史的高危人群一级预防',
    summary: '美国 FDA 批准依洛尤单抗（Repatha）的补充生物制品许可申请，将降低主要心血管事件风险的适应证扩大至“风险增加的成人”，不再限于已有心梗或卒中史者。依据为 III期 VESALIUS-CV 试验（12,257 名动脉粥样硬化或高危糖尿病患者，均无心梗/卒中史，LDL-C ≥90 mg/dL，中位随访 4.6 年）：三组分主要终点（冠心病死亡、心梗、缺血性卒中）5 年发生率 6.2% vs 8.0%，HR 0.75（95% CI 0.65–0.86）；四组分终点（加缺血驱动的动脉血运重建）HR 0.81。这是首个在无事件史高危人群中证实心血管结局获益的 PCSK9 抑制剂试验。AHA 2026 年会同期公布的预设分析显示，首次卒中风险降低 24%。同期公布的慢性肾病亚组预设分析（2,140 人，占 17.5%）：三组分 MACE HR 0.61（95% CI 0.46–0.81），四组分 MACE HR 0.77；5 年全因死亡率 12.0% 对 16.7%（HR 0.71）。',
    source: 'FDA 补充批准函（BLA 125522/S-047，2026-10-09）；VESALIUS-CV 试验（NEJM 2026）；AHA 2026 年会预设分析（摘要 14174、MDP0854）',
    sourceLinks: [
      { label: 'FDA 补充批准函（2026-10-09）', url: 'https://www.accessdata.fda.gov/drugsatfda_docs/appletter/2026/125522Orig1s047ltr.pdf' },
      { label: 'VESALIUS-CV（NEJM 2026）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/41211925/' },
      { label: 'ClinicalTrials.gov NCT03872401', url: 'https://clinicaltrials.gov/study/NCT03872401' },
      { label: 'VESALIUS-CV 预设分析（AHA 2026）· Pharmacy Times（2026-12-08）', url: 'https://www.pharmacytimes.com/view/evolocumab-cuts-first-cv-events-stroke-in-vesalius-cv-analyses' },
    ],
    drug: '依洛尤单抗', target: 'PCSK9', tech: '单克隆抗体', stage: '已上市',
  },
  {
    id: 'e39', date: '2026-09-24', type: '试验推进', level: '一般',
    title: 'VERVE-102 基因编辑疗法进入 II 期：HEART-3 试验启动招募',
    summary: 'Verve Therapeutics（礼来旗下）的体内碱基编辑疗法 VERVE-102 在 I 期 Heart-2 试验取得阳性中期结果后进入 II 期：HEART-3 试验（175 人）于 2026 年 9 月 24 日在 ClinicalTrials.gov 登记并启动，正在招募已确诊或高危动脉粥样硬化性心血管疾病、需进一步降低 LDL-C 的成人受试者，随机双盲对照安慰剂，单次静脉给药，主要终点为 90 天时 LDL-C 较基线变化百分比，预计主要完成时间为 2028 年 8 月。I 期 Heart-2 结果（NEJM 2026-05-25）：最高剂量组 PCSK9 降幅 88%、LDL-C 降幅 62%，随访 ≥1 年效果持续。II 期尚未公布结果，尚无心血管结局数据。',
    source: 'ClinicalTrials.gov NCT07839936（2026-09-24 登记，2026-12-09 更新）',
    sourceLinks: [
      { label: 'ClinicalTrials.gov NCT07839936', url: 'https://clinicaltrials.gov/study/NCT07839936' },
    ],
    drug: 'VERVE-102', target: 'PCSK9（基因）', tech: '基因编辑', stage: 'II期',
  },
  {
    id: 'e55', date: '2026-09-18', type: '获批', level: '重要',
    title: '莱达西贝普（Lyrokaul）获欧盟上市许可：每月一次皮下注射的 PCSK9 融合蛋白',
    summary: '欧洲药品管理局（EMA）产品页显示，莱达西贝普（lerodalcibep，欧盟商品名 Lyrokaul）于 2026 年 9 月 18 日获得全欧盟有效的上市许可（CHMP 积极意见 2026 年 7 月 23 日通过，上市许可持有人 LIB Therapeutics B.V.，EMA 产品编号 EMEA/H/C/006694），用于成人原发性高胆固醇血症（杂合子家族性与非家族性）或混合型血脂异常，作为饮食辅助：最大耐受剂量他汀仍未达 LDL-C 目标时与他汀（可加其他降脂药）联用，或他汀不耐受/禁忌者单用或与其他降脂药联用。该药为 PCSK9 结合融合蛋白，每月一次皮下注射（腹部或大腿前部上方，经培训可自行注射），处方药，并列入 EMA 额外监测名单。批准基于三项主要研究：478 名 HeFH 成人 24 周 LDL-C 平均下降约 51%，安慰剂组上升 8%；两项共 1,844 名 ASCVD 或 ASCVD 高危成人研究 52 周 LDL-C 分别下降 55% 与 49%，安慰剂组分别下降 0.1% 与上升 0.3%；第 4 周达到的降脂效果在研究期间保持一致。最常见不良反应（发生率不超过十分之一）为注射部位反应（如发红、瘀青）；EMA 认为其获益大于风险。该药此前已于 2025 年 12 月 12 日获美国 FDA 批准（商品名 LEROCHOL®）；中国预充式自动注射器上市申请已于 2026 年 12 月 4 日获 NMPA 受理。尚无心血管结局数据。本条为 2026-12-30 回填的站内缺口，非当日新消息。',
    source: 'EMA Lyrokaul 产品页（欧盟上市许可 2026-09-18，页面 2026-11-25 更新）',
    sourceLinks: [
      { label: 'EMA Lyrokaul 产品页（欧盟上市许可 2026-09-18）', url: 'https://www.ema.europa.eu/en/medicines/human/EPAR/lyrokaul' },
    ],
    drug: '莱达西贝普', target: 'PCSK9', tech: '融合蛋白', stage: '已上市',
  },
  {
    id: 'e56', date: '2026-09-15', type: '试验推进', level: '重要',
    title: '恒瑞瑞卡西单抗获 NMPA 同意开展 III 期临床试验：颅内动脉粥样硬化性狭窄降低卒中复发风险',
    summary: '恒瑞医药 2026 年 9 月 15 日公告，子公司广东恒瑞医药收到国家药品监督管理局核准签发的注射用瑞卡西单抗《药物临床试验批准通知书》（受理号 CXSL2600655，2026 年 6 月 17 日受理），同意本品开展 III 期临床试验，申请的适应症为颅内动脉粥样硬化性狭窄的成人患者，以降低卒中复发风险。瑞卡西单抗为恒瑞自主研发的抗 PCSK9 单克隆抗体，抑制 PCSK9 与 LDL 受体结合以降低 LDL-C，注射间隔可长达 8 周；已于 2025 年 1 月在国内获批上市，用于原发性高胆固醇血症和混合型血脂异常的成人患者（可与他汀等降脂疗法联用，或单药用于非家族性高胆固醇血症和混合型血脂异常）。本次 III 期为新适应症探索，疗效与安全性尚未确立，尚需完成临床试验并经 NMPA 审评、审批通过后方可用于该适应症。本条为 2026-12-31 回填的站内缺口，非当日新消息。',
    source: '恒瑞医药公告：关于获得药物临床试验批准通知书的公告（2026-09-15，公告编号临 2026-146）',
    sourceLinks: [
      { label: '恒瑞医药获临床试验批准通知书公告（2026-09-15）', url: 'https://static.cninfo.com.cn/finalpage/2026-09-16/1225564909.PDF' },
      { label: '恒瑞医药获药品注册证书公告（2025-01-12）', url: 'https://static.cninfo.com.cn/finalpage/2025-01-13/1222314246.PDF' },
    ],
    drug: '瑞卡西单抗', target: 'PCSK9', tech: '单克隆抗体', stage: '已上市',
  },
  {
    id: 'e26', date: '2026-09-15', type: '失败/未达终点', level: '重要',
    title: 'Vicadrostat 联合恩格列净的 EASi-KIDNEY III期试验提前终止',
    summary: '勃林格殷格翰 2026 年 9 月 15 日宣布，根据独立数据监察委员会的建议，提前终止醛固酮合成酶抑制剂 vicadrostat（BI 690517）联合恩格列净治疗慢性肾病的 III 期试验 EASi-KIDNEY（NCT06531824）：累计数据不支持主要复合终点（肾病进展与心血管风险）有显著临床获益的预期，未发现新的安全性信号。终止决定仅针对 EASi-KIDNEY，EASi 项目其余三项 III 期试验（心力衰竭与 2 型糖尿病合并心血管疾病）继续进行。II 期研究中 vicadrostat 联用恩格列净曾使尿白蛋白下降约 40%，但 III 期未能转化为终点获益。',
    source: 'Boehringer Ingelheim 公告（2026-09-15）；ClinicalTrials.gov NCT06531824',
    sourceLinks: [
      { label: 'Boehringer Ingelheim 公告（2026-09-15）', url: 'https://www.boehringer-ingelheim.com/human-health/boehringer-provides-update-easi-kidney-trial' },
      { label: 'ClinicalTrials.gov NCT06531824', url: 'https://clinicaltrials.gov/study/NCT06531824' },
    ],
    drug: 'Vicadrostat', target: 'CYP11B2', tech: '小分子', stage: 'III期进行中',
  },
  {
    id: 'e3', date: '2026-09', type: '指南更新', level: '重要',
    title: '2026 年 ACC/AHA 血脂管理指南发布，强化 Lp(a) 检测与风险管理',
    summary: '新版指南进一步明确 Lp(a) 作为独立心血管危险因素的地位，强调对高危人群检测 Lp(a)，并结合整体风险进行管理；对在研 Lp(a) 降低药物的证据现状作了梳理，指出心血管结局证据仍在积累中。',
    source: 'ACC / AHA 血脂管理指南（2026 年）',
    sourceLinks: [
      { label: '2026 ACC/AHA 血脂指南 · PubMed检索', url: 'https://pubmed.ncbi.nlm.nih.gov/?term=2026+ACC%2FAHA+cholesterol+guideline' },
    ],
    drug: '—', target: 'Lp(a)', tech: '—', stage: '—',
  },
  {
    id: 'e50', date: '2026-08-28', type: '指南更新', level: '重要',
    title: 'ESC 发布首部心血管病合并慢性肾病指南：CKD 患者收缩压目标 120–129 mmHg，eGFR <60 者不论血脂水平均推荐强化他汀方案',
    summary: '欧洲心脏病学会（ESC）与欧洲肾脏协会（ERA）2026 年 8 月 28 日在《欧洲心脏杂志》在线发布首部专门针对心血管病合并慢性肾病（CKD）的指南，8 月 29 日在 ESC 2026 年会宣讲；指南提出“STAMP on CKD”框架（筛查、分诊、处理 CKD 风险、调整心血管病管理、规划医疗服务）。与血压、血脂直接相关的推荐包括：所有心血管病患者（含高血压）均应以估算肾小球滤过率（eGFR）加尿白蛋白筛查 CKD（I 类推荐，C 级证据）；CKD 患者以标准化诊室血压筛查高血压，eGFR ≥30 ml/min/1.73 m² 且标准化诊室血压 ≥130/80 mmHg 者应强化降压，收缩压目标为 120–129 mmHg（可耐受时，I 类推荐，A 级证据），eGFR <30 者目标个体化，并推荐以动态或家庭血压监测识别白大衣、隐匿性与夜间高血压。血脂方面：新诊断 CKD 应查基线血脂谱（总胆固醇、LDL-C、HDL-C、甘油三酯，I 类推荐，C 级证据），可考虑测非 HDL-C 或载脂蛋白 B；未接受肾脏替代治疗且 eGFR <60 ml/min/1.73 m² 者，不论基线血脂水平，均推荐在 CKD 中已证实安全的强化他汀类方案（如中、高强度他汀单用或联合依折麦布，I 类推荐，A 级证据）以降低主要动脉粥样硬化事件风险；Lp(a) 可考虑纳入基线血脂评估，但降低 Lp(a) 的干预试验仍在进行中。指南同时强调尽早使用肾素-血管紧张素系统抑制剂与 SGLT2 抑制剂并联合他汀类治疗。上述血压与他汀推荐针对 CKD 人群，不改变一般高血压或高血脂人群的治疗目标。本条为 2026-12-25 回填的站内缺口，非当日新消息。',
    source: 'ESC/ERA 指南全文（Eur Heart J，2026-08-28 在线发表，DOI 10.1093/eurheartj/ehag098，PMID 42661426）；ESC 新闻稿（2026-08-28）',
    sourceLinks: [
      { label: '指南全文（Eur Heart J，DOI 10.1093/eurheartj/ehag098）', url: 'https://doi.org/10.1093/eurheartj/ehag098' },
      { label: 'ESC 新闻稿（2026-08-28）', url: 'https://www.escardio.org/news/press/press-releases/new-esc-guidelines-recommend-all-patients-with-heart-disease-are-tested-for-kidney-disease/' },
      { label: 'PubMed PMID 42661426', url: 'https://pubmed.ncbi.nlm.nih.gov/42661426/' },
    ],
    drug: '心血管病合并慢性肾病管理', target: '血压 / 血脂管理', tech: '指南', stage: '已发布',
  },
  {
    id: 'e14', date: '2026-07-16', type: '获批', level: '重大',
    title: 'Enlicitide（Lipfendra）获美国 FDA 批准：首款口服 PCSK9 抑制剂',
    summary: 'FDA 批准 Merck 的 enlicitide（商品名 Lipfendra）20 mg 每日一次口服，用于成人高胆固醇血症（含杂合子家族性高胆固醇血症），作为饮食与运动的辅助治疗。这是首款获批的口服 PCSK9 抑制剂。批准基于 CORALreef 项目两项 III期试验：CORALreef Lipids（2,909 人）24 周 LDL-C 较基线下降 57.1%，安慰剂校正降幅 55.8 个百分点；CORALreef HeFH 安慰剂校正降幅约 59%。心血管结局试验 CORALreef Outcomes（14,500 余人）正在进行中，尚未公布关键结果。',
    source: 'FDA 批准公告（2026-07）；Merck 公告（2026-07-16）；CORALreef Lipids 试验（NEJM 2026）',
    sourceLinks: [
      { label: 'FDA 批准公告（2026-07）', url: 'https://www.fda.gov/news-events/press-announcements/fda-approves-first-oral-pcsk9-inhibitor-lower-ldl-cholesterol-adults-high-cholesterol' },
      { label: 'CORALreef Lipids（NEJM 2026）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/41879224/' },
      { label: 'ClinicalTrials.gov NCT05952856', url: 'https://clinicaltrials.gov/study/NCT05952856' },
    ],
    drug: 'Enlicitide', target: 'PCSK9', tech: '口服小分子', stage: '已上市',
  },
  {
    id: 'e33', date: '2026-05-25', type: '结果公布', level: '重要',
    title: 'VERVE-102 基因编辑疗法 I 期结果发表于 NEJM：单次给药降 LDL-C 最高 62%，效果持续一年以上',
    summary: 'Verve Therapeutics（礼来旗下）的体内碱基编辑疗法 VERVE-102 I 期 Heart-2 试验中期结果发表于《新英格兰医学杂志》：35 名杂合子家族性高胆固醇血症或早发冠心病成人接受单次静脉输注，六个剂量组（0.3–1.0 mg/kg）中 PCSK9 降幅呈剂量依赖性，最高剂量组降幅 88%，LDL-C 降幅 62%（绝对值下降 78 mg/dL）；15 名随访至少 1 年的受试者降幅持续，无剂量限制性毒性，未出现治疗相关的血小板减少或主要心血管事件。这是首个在人体证实持久降脂效果的体内基因编辑疗法，但样本仅 35 人、随访最长 18 个月，尚无心血管结局数据，长期安全性与脱靶效应需 15 年随访验证。',
    source: 'Vafai 等，NEJM（2026-05-25）；ClinicalTrials.gov NCT06164730',
    sourceLinks: [
      { label: 'Heart-2（NEJM 2026）', url: 'https://www.nejm.org/doi/abs/10.1056/NEJMoa2601283' },
      { label: 'ClinicalTrials.gov NCT06164730', url: 'https://clinicaltrials.gov/study/NCT06164730' },
    ],
    drug: 'VERVE-102', target: 'PCSK9（基因）', tech: '基因编辑', stage: '早期在研',
  },
  {
    id: 'e15', date: '2026-05-15', type: '获批', level: '重大',
    title: 'Baxdrostat（Baxfendy）获美国 FDA 批准：首款醛固酮合成酶抑制剂',
    summary: 'FDA 批准阿斯利康的 baxdrostat（商品名 Baxfendy）用于联用治疗未控制高血压：成人患者在其他降压药控制不佳时加用，推荐剂量 2 mg 每日一次。这是首款获批的醛固酮合成酶抑制剂。批准基于 III期 BaxHTN 试验：2 mg 组 12 周诊室收缩压较基线下降 15.7 mmHg，安慰剂校正下降 9.8 mmHg。',
    source: 'FDA 批准文件（NDA 219878，2026-05-15）；阿斯利康公告（2026-05-18）',
    sourceLinks: [
      { label: 'FDA 批准文件（NDA 219878）', url: 'https://www.accessdata.fda.gov/drugsatfda_docs/nda/2026/219878Orig1s000Approv.pdf' },
      { label: 'FDA 2026 年新药批准', url: 'https://www.fda.gov/drugs/novel-drug-approvals-fda/novel-drug-approvals-2026' },
    ],
    drug: 'Baxdrostat', target: 'CYP11B2', tech: '小分子', stage: '已上市',
  },
  {
    id: 'e32', date: '2025-09-06', type: '结果公布', level: '重要',
    title: 'Baxdrostat FigHTN II期试验：慢性肾病合并未控制高血压患者收缩压降 8.1 mmHg，尿白蛋白降 55%',
    summary: 'II期 FigHTN 试验（195 名慢性肾病合并未控制高血压患者，平均 eGFR 44 ml/min/1.73 m²）在 2025 年美国心脏协会高血压科学年会公布、同步发表于《美国肾脏病学会杂志》：加用 baxdrostat 26 周后，收缩压较安慰剂组多降 8.1 mmHg，尿白蛋白/肌酐比值（UACR）较安慰剂组低 55.2%。高钾血症发生率 41%，安慰剂组 5%；严重不良事件 9% 对 3%，无死亡。2026 年 10 月 21 日《美国肾脏病学会临床杂志》的事后中介分析显示，尿白蛋白降幅中仅约 13% 经由收缩压下降介导，提示 baxdrostat 可能通过不依赖降压的途径发挥肾脏保护作用，但该分析为探索性、随访仅 26 周。能否延缓肾功能衰竭尚待验证：baxdrostat 联合达格列净的两项 III期试验 BaxDuo-Arctic 与 BaxDuo-Pacific 正在进行中。',
    source: 'FigHTN 试验（JASN 2026），ClinicalTrials.gov NCT05432167；CJASN 中介分析（2026-10-21）',
    sourceLinks: [
      { label: 'FigHTN（JASN 2026）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/40913594/' },
      { label: 'FigHTN 中介分析（CJASN 2026）', url: 'https://journals.lww.com/cjasn/fulltext/10.2215/cjn.0000001248~effects-of-aldosterone-synthase-inhibitor-baxdrostat-on' },
      { label: 'ClinicalTrials.gov NCT05432167', url: 'https://clinicaltrials.gov/study/NCT05432167' },
    ],
    drug: 'Baxdrostat', target: 'CYP11B2', tech: '小分子', stage: '已上市',
  },
  {
    id: 'e37', date: '2025-08-30', type: '失败/未达终点', level: '重要',
    title: 'Zilebesiran KARDIA-3 II期试验未达到预设统计学显著性：高危人群加用降压有限，利尿剂亚组获益更明显',
    summary: 'Roche 与 Alnylam 在 ESC 2025 年会 late-breaker 专场公布 KARDIA-3 II期结果：270 名未控制高血压合并心血管疾病或高危的患者（A 队列，eGFR ≥45）在 2–4 种背景降压药基础上加用 zilebesiran，300 mg 组 3 个月时诊室收缩压安慰剂校正下降 5.0 mmHg（P=0.0431），600 mg 组下降 3.3 mmHg（P=0.1830）；因多重性校正，试验整体未达到预设的统计学显著性标准。基线收缩压 ≥140 mmHg 且联用利尿剂的患者 3 个月时安慰剂校正下降 9.2 mmHg，6 个月时下降 8.3 mmHg；2026 年 12 月 Duke 临床研究所公布的事后分析进一步显示，该亚组日间动态收缩压下降 7.9 mmHg、夜间下降 8.6 mmHg。安全性良好，90% 以上患者联用 ACEI 或 ARB。这一结果直接决定了 III期 ZENITH 结局试验的人群与方案：以 300 mg 每半年一次、联用利尿剂为背景的患者为主。',
    source: 'Roche / Alnylam 公告（2025-08-30）；ClinicalTrials.gov NCT06272487；Alnylam KARDIA-3 资料页；Duke 临床研究所事后分析（2026-12-02）',
    sourceLinks: [
      { label: 'Roche / Alnylam 公告（2025-08-30）', url: 'https://www.roche.com/media/releases/med-cor-2025-08-30' },
      { label: 'ClinicalTrials.gov NCT06272487', url: 'https://clinicaltrials.gov/study/NCT06272487' },
      { label: 'Alnylam KARDIA-3 资料页', url: 'https://www.rnaiscience.com/zilebesiran-kardia-3-study' },
    ],
    drug: 'Zilebesiran', target: 'AGT', tech: 'siRNA', stage: 'III期进行中',
  },
  {
    id: 'e4', date: '2025-08-30', type: '结果公布', level: '重大',
    title: 'BaxHTN III期结果在 ESC 大会公布并发表于 NEJM',
    summary: '796 名未控制或难治性高血压患者随机接受 baxdrostat 1 mg、2 mg 或安慰剂，12 周时 2 mg 组诊室收缩压较基线下降 15.7 mmHg，安慰剂校正下降 9.8 mmHg；1 mg 组安慰剂校正下降 8.7 mmHg。两剂量均达到主要终点与全部次要终点。主要安全性关注点为高钾血症（2 mg 组血钾 > 6.0 mmol/L 占 3.0%，安慰剂组 0.4%）。',
    source: 'BaxHTN 试验（NEJM 2025），ClinicalTrials.gov NCT06034743；ESC 2025 大会',
    sourceLinks: [
      { label: 'BaxHTN（NEJM 2025）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/40888730/' },
      { label: 'ClinicalTrials.gov NCT06034743', url: 'https://clinicaltrials.gov/study/NCT06034743' },
    ],
    drug: 'Baxdrostat', target: 'CYP11B2', tech: '小分子', stage: 'III期完成',
  },
  {
    id: 'e5', date: '2025-08', type: '试验推进', level: '重要',
    title: 'Zilebesiran 进入 III期心血管结局试验 ZENITH',
    summary: 'Alnylam 与 Roche 宣布推进 zilebesiran 进入全球 III期结局试验 ZENITH，计划入组约 11,000 名未控制高血压合并已确诊心血管疾病或高危的患者，比较每半年注射一次 zilebesiran 300 mg 与安慰剂的心血管事件。',
    source: 'Alnylam / Roche 公告（2025-08）',
    sourceLinks: [
      { label: 'Roche / Alnylam 公告（2025-08-30）', url: 'https://www.roche.com/media/releases/med-cor-2025-08-30' },
    ],
    drug: 'Zilebesiran', target: 'AGT', tech: 'siRNA', stage: 'III期进行中',
  },
  {
    id: 'e6', date: '2025-03', type: '结果公布', level: '重要',
    title: 'KARDIA-2 试验结果发表：zilebesiran 联合常用降压药仍有效',
    summary: '在单药控制不佳的高血压患者中，单次注射 zilebesiran 300 mg 联合吲达帕胺、氨氯地平或奥美沙坦，3 个月时日间动态收缩压安慰剂校正下降约 8.7–12.1 mmHg，效果持续至 6 个月，三组背景用药结果一致。',
    source: 'KARDIA-2 试验（JAMA 2025）',
    sourceLinks: [
      { label: 'KARDIA-2（JAMA 2025）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/40434761/' },
    ],
    drug: 'Zilebesiran', target: 'AGT', tech: 'siRNA', stage: 'III期进行中',
  },
  {
    id: 'e7', date: '2024-03', type: '获批', level: '重要',
    title: 'Aprocitentan 获美国 FDA 批准用于难治性高血压',
    summary: 'Aprocitentan（商品名 Tryvio）成为首个获批用于难治性高血压的双重内皮素受体拮抗剂。PRECISION 试验中，4 周时诊室收缩压安慰剂校正下降约 3.8 mmHg，效果持续至 48 周。',
    source: 'FDA 批准公告（2024-03）；PRECISION 试验（Lancet 2022）',
    sourceLinks: [
      { label: 'FDA 新药批准 2024', url: 'https://www.fda.gov/drugs/novel-drug-approvals-fda/novel-drug-approvals-2024' },
      { label: 'PRECISION（Lancet 2022）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/36356632/' },
    ],
    drug: 'Aprocitentan', target: '内皮素受体', tech: '小分子', stage: '已上市',
  },
  {
    id: 'e8', date: '2024-02', type: '结果公布', level: '重要',
    title: 'KARDIA-1 试验结果发表：降压 siRNA 单次注射降压持续半年',
    summary: '377 名轻中度高血压患者单次皮下注射 zilebesiran 150、300 或 600 mg，3 个月时 24 小时动态收缩压安慰剂校正下降分别为 14.1、16.7 和 15.7 mmHg，效果持续至 6 个月，血清血管紧张素原下降超过 90%。',
    source: 'KARDIA-1 试验（JAMA 2024）',
    sourceLinks: [
      { label: 'KARDIA-1（JAMA 2024）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/38363577/' },
    ],
    drug: 'Zilebesiran', target: 'AGT', tech: 'siRNA', stage: 'III期进行中',
  },
  {
    id: 'e9', date: '2023-11', type: '获批', level: '重要',
    title: '美国 FDA 批准两款肾去神经术器械',
    summary: 'FDA 批准 Medtronic Symplicity Spyral 与 Recor Paradise 两款肾去神经术器械，用于难治性高血压的器械治疗。多项随机对照试验显示，肾去神经术组诊室收缩压较对照组多降约 5–10 mmHg。',
    source: 'FDA 批准公告（2023-11）；SPYRAL HTN-ON MED、RADIANCE-HTN 试验',
    sourceLinks: [
      { label: 'FDA 批准公告（2023-11）', url: 'https://www.fda.gov/news-events/press-announcements/fda-roundup-november-17-2023' },
      { label: 'SPYRAL HTN-ON MED（Lancet 2022）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/35390320/' },
    ],
    drug: '肾去神经术', target: '肾交感神经', tech: '器械', stage: '已上市',
  },
  {
    id: 'e10', date: '2023-11', type: '结果公布', level: '重要',
    title: 'OCEAN(a)-DOSE 试验结果发表：olpasiran 使 Lp(a) 下降超过 95%',
    summary: '281 名已确诊动脉粥样硬化性心血管疾病且 Lp(a) 升高的患者中，olpasiran 高剂量组 36 周时 Lp(a) 安慰剂校正降幅达 -97.4%（75 mg 组）至 -101.1%（225 mg 每 12 周组），接近完全抑制。心血管结局试验 OCEAN(a)-Outcomes 随后启动。',
    source: 'OCEAN(a)-DOSE 试验（NEJM 2023）',
    sourceLinks: [
      { label: 'OCEAN(a)-DOSE · PubMed检索', url: 'https://pubmed.ncbi.nlm.nih.gov/?term=OCEAN%28a%29-DOSE+olpasiran' },
    ],
    drug: 'Olpasiran', target: 'LPA', tech: 'siRNA', stage: 'III期进行中',
  },
  {
    id: 'e11', date: '2023-04', type: '结果公布', level: '重要',
    title: 'CLEAR Outcomes 试验结果发表：贝派地酸降低心血管事件',
    summary: '13,970 名他汀不耐受患者中，贝派地酸 180 mg 每日一次，四组分主要心血管事件发生率 11.7%，安慰剂组 13.3%，风险比 HR 0.87；三组分次要终点 HR 0.85；6 个月 LDL-C 降幅约 21%。',
    source: 'CLEAR Outcomes 试验（NEJM 2023），ClinicalTrials.gov NCT02993406',
    sourceLinks: [
      { label: 'CLEAR Outcomes（NEJM 2023）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/36876740/' },
      { label: 'ClinicalTrials.gov NCT02993406', url: 'https://clinicaltrials.gov/study/NCT02993406' },
    ],
    drug: '贝派地酸', target: 'ACL', tech: '小分子', stage: '已上市',
  },
  {
    id: 'e12', date: '2023-02', type: '结果公布', level: '一般',
    title: 'BrigHTN II期试验结果发表：baxdrostat 用于难治性高血压',
    summary: '248 名难治性高血压患者中，baxdrostat 2 mg 组 12 周时诊室收缩压安慰剂校正下降约 11 mmHg，醛固酮被抑制，治疗剂量下未见皮质醇合成受影响，为后续 III期试验奠定基础。',
    source: 'BrigHTN 试验（NEJM 2023）',
    sourceLinks: [
      { label: 'BrigHTN（NEJM 2023）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/36342143/' },
    ],
    drug: 'Baxdrostat', target: 'CYP11B2', tech: '小分子', stage: 'III期完成',
  },
  {
    id: 'e13', date: '2020-03', type: '结果公布', level: '一般',
    title: 'ORION-10 / ORION-11 试验结果发表：英克司兰 LDL-C 降幅约 50%',
    summary: '两项 III期试验中，英克司兰维持期每半年皮下注射一次，LDL-C 降幅约 50%，耐受性总体良好。心血管结局试验 ORION-4 已于 2026-11-23 公布 topline 结果：达到主要终点，MACE 风险显著降低（具体数值未披露），完整数据计划 2027 年上半年发表。',
    source: 'ORION-10 / ORION-11 试验（NEJM 2020）',
    sourceLinks: [
      { label: 'ORION-10/11（NEJM 2020）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/32187462/' },
    ],
    drug: '英克司兰', target: 'PCSK9', tech: 'siRNA', stage: '已上市',
  }
];

// ---------------- 试验追踪（16 项） ----------------
// status: 已完成（结果已公布） | 已完成（主要终点未达到） | 进行中 | 已完成
// 只有三个试验写了已核实的 ClinicalTrials.gov 编号，其余只写试验名。
export const TRIALS = [
  { id: 't1', trial: 'BaxHTN', drug: 'Baxdrostat', phase: 'III期', indication: '未控制 / 难治性高血压', endpoint: '12 周诊室收缩压较基线变化', status: '已完成（结果已公布）', result: '2 mg 组较基线 -15.7 mmHg，安慰剂校正 -9.8 mmHg（NEJM 2025）', nct: 'NCT06034743', changeLog: '2023-02 II期 BrigHTN 发表 → 2025-08 III期结果公布（NEJM）→ 2026-05 获美国 FDA 批准 → 2026-11 获 EMA CHMP 积极意见。',
     sourceLinks: [
      { label: 'BaxHTN（NEJM 2025）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/40888730/' },
      { label: 'ClinicalTrials.gov NCT06034743', url: 'https://clinicaltrials.gov/study/NCT06034743' },
    ], },
  { id: 't2', trial: 'Bax24', drug: 'Baxdrostat', phase: 'III期', indication: '难治性高血压', endpoint: '12 周 24 小时动态收缩压变化', status: '已完成（结果已公布）', result: '2 mg 组 24 小时动态收缩压较基线 -16.6 mmHg，安慰剂校正 -14.0 mmHg（Lancet 2025）', nct: '', changeLog: '2025 年完成并公布结果；与 BaxHTN 共同支撑监管审评。',
     sourceLinks: [
      { label: 'Bax24（Lancet 2026）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/41794437/' },
    ], },
  { id: 't3', trial: 'BrigHTN', drug: 'Baxdrostat', phase: 'II期', indication: '难治性高血压', endpoint: '12 周诊室收缩压变化', status: '已完成（结果已公布）', result: '2 mg 组安慰剂校正下降约 11 mmHg（NEJM 2023）', nct: '', changeLog: '2023-02 结果发表；HALO 试验（未控制高血压）同期未达主要终点。',
     sourceLinks: [
      { label: 'BrigHTN（NEJM 2023）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/36342143/' },
    ], },
  { id: 't24', trial: 'FigHTN', drug: 'Baxdrostat', phase: 'II期', indication: '慢性肾病合并未控制高血压', endpoint: '26 周诊室收缩压较基线变化', status: '已完成（结果已公布）', result: '收缩压安慰剂校正 -8.1 mmHg；UACR 较安慰剂组低 55.2%（JASN 2026）', nct: 'NCT05432167', changeLog: '2025-09 AHA 高血压科学年会公布并发表于 JASN → 2026-10-21 CJASN 中介分析：尿白蛋白降幅仅约 13% 经降压介导 → 联合达格列净的两项 III期试验 BaxDuo-Arctic / BaxDuo-Pacific 进行中。',
     sourceLinks: [
      { label: 'FigHTN（JASN 2026）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/40913594/' },
      { label: 'ClinicalTrials.gov NCT05432167', url: 'https://clinicaltrials.gov/study/NCT05432167' },
    ], },
  { id: 't18', trial: 'Launch-HTN', drug: 'Lorundrostat', phase: 'III期', indication: '未控制 / 难治性高血压', endpoint: '6 周自动诊室收缩压较基线变化', status: '已完成（结果已公布）', result: '50 mg 组 6 周安慰剂校正 -9.1 mmHg，12 周 -11.7 mmHg（JAMA 2025）；延长试验 Transform-HTN 48 周降幅维持 17.8 mmHg', nct: 'NCT06153693', changeLog: '2025-03 III期 topline 达主要终点 → 2025-06 发表于 JAMA → 2026-11-08 Transform-HTN 48 周数据在 AHA 2026 公布 → 2026-12-21 获美国 FDA 批准（商品名 Lohypto，联用治疗控制不佳的成人高血压），预计 2027 年 1 月初上市。',
    sourceLinks: [
      { label: 'Launch-HTN（JAMA 2025）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/40587141/' },
      { label: 'ClinicalTrials.gov NCT06153693', url: 'https://clinicaltrials.gov/study/NCT06153693' },
    ], },
  { id: 't19', trial: 'SHR-1918-301', drug: '芮弗西拜单抗', phase: 'III期', indication: '纯合子家族性高胆固醇血症（HoFH）', endpoint: '12 周 LDL-C 较基线变化', status: '已完成（结果已公布）', result: '12 周 LDL-C -58.8%，安慰剂校正差异 -64.2 个百分点（ESC 2026 LBA）；2026-11-12 获 NMPA 批准', nct: 'NCT06723652', changeLog: '2026 年 ESC 年会 LBA 公布 III期结果 → 2026-11-12 获 NMPA 批准上市。',
    sourceLinks: [
      { label: '恒瑞医药公告（2026-11-12）· 港交所', url: 'https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1112/2026111200628.pdf' },
      { label: 'ClinicalTrials.gov NCT06723652', url: 'https://clinicaltrials.gov/study/NCT06723652' },
    ], },
  { id: 't20', trial: 'EASi-KIDNEY', drug: 'Vicadrostat', phase: 'III期', indication: '慢性肾病', endpoint: '肾病进展与心血管风险主要复合终点', status: '已终止', result: '2026-09-15 提前终止：独立数据监察委员会评估认为主要复合终点无显著获益预期；未发现新的安全性信号', nct: 'NCT06531824', changeLog: '2026-09-15 勃林格殷格翰宣布提前终止 EASi-KIDNEY；EASi 项目其余三项 III 期试验继续进行。',
     sourceLinks: [
      { label: 'Boehringer Ingelheim 公告（2026-09-15）', url: 'https://www.boehringer-ingelheim.com/human-health/boehringer-provides-update-easi-kidney-trial' },
      { label: 'ClinicalTrials.gov NCT06531824', url: 'https://clinicaltrials.gov/study/NCT06531824' },
    ], },
  { id: 't4', trial: 'KARDIA-1', drug: 'Zilebesiran', phase: 'II期', indication: '轻中度高血压', endpoint: '3 个月 24 小时平均收缩压变化', status: '已完成（结果已公布）', result: '300 mg 组安慰剂校正 -16.7 mmHg，效果持续至 6 个月（JAMA 2024）', nct: '', changeLog: '2024-02 结果发表 → 2025 年进入 III期 ZENITH。',
     sourceLinks: [
      { label: 'KARDIA-1（JAMA 2024）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/38363577/' },
    ], },
  { id: 't5', trial: 'KARDIA-2', drug: 'Zilebesiran', phase: 'II期', indication: '单药控制不佳的高血压', endpoint: '3 个月日间动态收缩压变化', status: '已完成（结果已公布）', result: '联合背景用药，安慰剂校正下降约 8.7–12.1 mmHg（JAMA 2025）', nct: '', changeLog: '2025-03 结果发表。',
     sourceLinks: [
      { label: 'KARDIA-2（JAMA 2025）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/40434761/' },
    ], },
  { id: 't26', trial: 'KARDIA-3', drug: 'Zilebesiran', phase: 'II期', indication: '未控制高血压合并心血管疾病或高危（加用治疗）', endpoint: '3 个月诊室收缩压变化', status: '已完成（结果已公布）', result: '300 mg 组安慰剂校正 -5.0 mmHg（P=0.0431），600 mg 组 -3.3 mmHg（P=0.1830）；因多重性校正未达到预设统计学显著性；利尿剂亚组（基线 SBP ≥140 mmHg）-9.2 mmHg（ESC 2025）', nct: 'NCT06272487', changeLog: '2025-08-30 ESC 2025 年会 late-breaker 公布结果 → 未达到预设统计学显著性，但确定了 ZENITH III期试验的人群与方案（300 mg、联用利尿剂背景）。',
     sourceLinks: [
      { label: 'KARDIA-3（ESC 2025）· Roche / Alnylam 公告', url: 'https://www.roche.com/media/releases/med-cor-2025-08-30' },
      { label: 'ClinicalTrials.gov NCT06272487', url: 'https://clinicaltrials.gov/study/NCT06272487' },
    ], },
  { id: 't6', trial: 'ZENITH', drug: 'Zilebesiran', phase: 'III期', indication: '未控制高血压合并心血管疾病或高危', endpoint: '主要心血管事件（MACE）', status: '进行中', result: '在研中，尚未公布关键结果', nct: '', changeLog: '2025-08 启动，计划入组约 11,000 人，覆盖约 35 个国家。',
     sourceLinks: [
      { label: 'Roche / Alnylam 公告（2025-08-30）', url: 'https://www.roche.com/media/releases/med-cor-2025-08-30' },
    ], },
  { id: 't7', trial: 'ORION-10 / ORION-11', drug: '英克司兰', phase: 'III期', indication: '动脉粥样硬化性心血管疾病 / 高危', endpoint: 'LDL-C 降幅', status: '已完成（结果已公布）', result: 'LDL-C 降幅约 50%（NEJM 2020）', nct: '', changeLog: '2020-03 结果发表；2026-11-23 结局试验 ORION-4 公布 topline 结果：达到主要终点，MACE 风险显著降低（具体数值未披露），完整数据计划 2027 年上半年发表。',
     sourceLinks: [
      { label: 'ORION-10/11（NEJM 2020）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/32187462/' },
    ], },
  { id: 't16', trial: 'ORION-4', drug: '英克司兰', phase: 'III期', indication: '已确诊动脉粥样硬化性心血管疾病', endpoint: '主要心血管事件（MACE）', status: '已完成（结果已公布）', result: '达到主要终点：MACE 风险统计学显著且有临床意义地降低（topline 结果，具体数值未披露）；完整数据计划 2027 年上半年发表', nct: 'NCT03705234', changeLog: '2026-11-23 诺华公布 topline 结果，达到主要终点；完整数据计划 2027 年上半年发表。',
     sourceLinks: [
      { label: 'ORION-4 topline 结果 · 诺华公告（2026-11-23）', url: 'https://www.globenewswire.com/news-release/2026/11/23/3408011/0/en/twice-yearly-leqvio-inclisiran-reduced-cardiovascular-event-risk-in-first-outcomes-study-of-an-sirna-therapy-in-ascvd.html' },
      { label: 'ClinicalTrials.gov NCT03705234', url: 'https://clinicaltrials.gov/study/NCT03705234' },
    ], },
  { id: 't17', trial: 'TYDAL-TIMI 78', drug: 'MAR001', phase: 'IIb 期', indication: '高甘油三酯血症', endpoint: '12 周空腹甘油三酯较基线变化', status: '进行中', result: 'Part A：12 周安慰剂校正降幅 -39.1 至 -45.3 个百分点（NEJM 2026）；Part B（重度高甘油三酯血症）正在入组', nct: 'NCT07028749', changeLog: '2026-11-09 AHA 2026 年会 late-breaker 公布并发表于 NEJM → Part B 开始入组重度高甘油三酯血症患者。',
     sourceLinks: [
      { label: 'TYDAL-TIMI 78（NEJM 2026）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/43002172/' },
      { label: 'ClinicalTrials.gov NCT07028749', url: 'https://clinicaltrials.gov/study/NCT07028749' },
    ], },
  { id: 't8', trial: 'FOURIER', drug: '依洛尤单抗', phase: 'III期', indication: '已确诊动脉粥样硬化性心血管疾病', endpoint: '主要心血管事件（MACE）', status: '已完成（结果已公布）', result: 'LDL-C 降幅约 59%，MACE HR 0.85（NEJM 2017）', nct: '', changeLog: '2017 年结果发表；长期随访持续进行中。',
     sourceLinks: [
      { label: 'FOURIER（NEJM 2017）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/28304224/' },
    ], },
  { id: 't21', trial: 'VESALIUS-CV', drug: '依洛尤单抗', phase: 'III期', indication: '动脉粥样硬化或高危糖尿病、无心梗/卒中史', endpoint: '主要心血管事件（MACE）', status: '已完成（结果已公布）', result: '三组分 MACE HR 0.75（6.2% vs 8.0%，5 年），四组分 MACE HR 0.81（NEJM 2026）；2026-10-09 FDA 扩大适应证至一级预防', nct: 'NCT03872401', changeLog: '2025-11 AHA 2025 年会公布主要结果并发表于 NEJM → 2026-10-09 FDA 批准扩大适应证至无心梗/卒中史的高危成人 → 2026-11 AHA 2026 年会公布慢性肾病亚组与首次卒中预设分析。',
     sourceLinks: [
      { label: 'VESALIUS-CV（NEJM 2026）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/41211925/' },
      { label: 'ClinicalTrials.gov NCT03872401', url: 'https://clinicaltrials.gov/study/NCT03872401' },
      { label: 'VESALIUS-CV 预设分析（AHA 2026）· Pharmacy Times（2026-12-08）', url: 'https://www.pharmacytimes.com/view/evolocumab-cuts-first-cv-events-stroke-in-vesalius-cv-analyses' },
    ], },
  { id: 't22', trial: 'CORE / CORE2', drug: 'Olezarsen', phase: 'III期', indication: '重度高甘油三酯血症', endpoint: '6 个月空腹甘油三酯较基线变化', status: '已完成（结果已公布）', result: '6 个月甘油三酯安慰剂校正降幅 -49.2 至 -72.2 个百分点；急性胰腺炎率比 0.15（NEJM 2026）；2026-11-17 获欧盟批准用于空腹甘油三酯 ≥880 mg/dL 成人', nct: 'NCT05079919 / NCT05552326', changeLog: '2025-11 AHA 2025 年会公布结果并发表于 NEJM → 2026-06 获美国 FDA 批准（甘油三酯 ≥500 mg/dL）→ 2026-11-17 获欧盟批准（甘油三酯 ≥880 mg/dL）。',
     sourceLinks: [
      { label: 'CORE / CORE2（NEJM 2026）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/41211918/' },
      { label: 'ClinicalTrials.gov NCT05079919', url: 'https://clinicaltrials.gov/study/NCT05079919' },
      { label: 'ClinicalTrials.gov NCT05552326', url: 'https://clinicaltrials.gov/study/NCT05552326' },
    ], },
  { id: 't9', trial: 'ODYSSEY OUTCOMES', drug: '阿利西尤单抗', phase: 'III期', indication: '急性冠脉综合征后', endpoint: '主要心血管事件（MACE）', status: '已完成（结果已公布）', result: 'MACE HR 0.85（NEJM 2018）', nct: '', changeLog: '2018 年结果发表。',
     sourceLinks: [
      { label: 'ODYSSEY OUTCOMES（NEJM 2018）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/30403574/' },
    ], },
  { id: 't10', trial: 'CLEAR Outcomes', drug: '贝派地酸', phase: 'III期', indication: '他汀不耐受', endpoint: '四组分 MACE', status: '已完成（结果已公布）', result: '四组分 MACE HR 0.87（11.7% vs 13.3%），三组分 MACE HR 0.85（NEJM 2023）', nct: 'NCT02993406', changeLog: '2023-04 结果发表；13,970 名患者，中位随访 40.6 个月。',
     sourceLinks: [
      { label: 'CLEAR Outcomes（NEJM 2023）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/36876740/' },
      { label: 'ClinicalTrials.gov NCT02993406', url: 'https://clinicaltrials.gov/study/NCT02993406' },
    ], },
  { id: 't11', trial: 'Lp(a)HORIZON', drug: 'Pelacarsen', phase: 'III期', indication: '已确诊心血管疾病且 Lp(a) 升高', endpoint: '主要心血管事件（MACE）', status: '已完成（主要终点未达到）', result: '主要终点 12.3% vs 12.1%，HR 1.02（NEJM 2026-11-07）；开发项目已终止', nct: 'NCT04023552', changeLog: '2026-09 申办方公布 topline 未达终点 → 2026-11-07 AHA 大会公布完整结果并发表于 NEJM → 诺华宣布终止 ASCVD 开发项目 → 2026-11 至 12 月其余四项 III 期研究（ADD-VANTAGE、HORIZON 延长、滚动延长、血浆分离置换延长）登记状态陆续更新为已终止。',
     sourceLinks: [
      { label: 'Lp(a)HORIZON（NEJM 2026）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/43001734/' },
      { label: 'ClinicalTrials.gov NCT04023552', url: 'https://clinicaltrials.gov/study/NCT04023552' },
    ], },
  { id: 't12', trial: 'OCEAN(a)-DOSE', drug: 'Olpasiran', phase: 'II期', indication: '已确诊动脉粥样硬化性心血管疾病且 Lp(a) 升高', endpoint: 'Lp(a) 降幅', status: '已完成（结果已公布）', result: '高剂量组 Lp(a) 降幅超过 95%（NEJM 2023）；结局试验 OCEAN(a)-Outcomes 进行中', nct: '', changeLog: '2023-11 结果发表 → III期 OCEAN(a)-Outcomes 进行中，尚未公布关键结果。',
     sourceLinks: [
      { label: 'OCEAN(a)-DOSE · PubMed检索', url: 'https://pubmed.ncbi.nlm.nih.gov/?term=OCEAN%28a%29-DOSE+olpasiran' },
    ], },
  { id: 't13', trial: 'ACCLAIM-Lp(a)', drug: 'Lepodisiran', phase: 'III期', indication: '动脉粥样硬化性心血管疾病或高危', endpoint: '主要心血管事件（MACE）', status: '进行中', result: '在研中，尚未公布关键结果', nct: '', changeLog: 'II期显示 Lp(a) 降幅约 94% 且持续 12 个月以上；III期进行中。',
     sourceLinks: [
      { label: 'ACCLAIM-Lp(a) · PubMed检索', url: 'https://pubmed.ncbi.nlm.nih.gov/?term=ACCLAIM-Lp%28a%29+lepodisiran' },
    ], },
  { id: 't14', trial: 'PRECISION', drug: 'Aprocitentan', phase: 'III期', indication: '难治性高血压', endpoint: '4 周诊室收缩压变化', status: '已完成（结果已公布）', result: '安慰剂校正下降约 3.8 mmHg，效果持续至 48 周（Lancet 2022）；2024-03 美国 FDA 批准', nct: '', changeLog: '2022 年结果发表 → 2024-03 FDA 批准用于难治性高血压。',
     sourceLinks: [
      { label: 'PRECISION（Lancet 2022）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/36356632/' },
    ], },
  { id: 't15', trial: 'SPYRAL HTN-ON MED / RADIANCE-HTN', drug: '肾去神经术', phase: 'II–III期', indication: '难治性 / 轻中度高血压', endpoint: '诊室与动态收缩压变化', status: '已完成（结果已公布）', result: '诊室收缩压较对照组多降约 5–10 mmHg；2023-11 美国 FDA 批准两款器械', nct: '', changeLog: '多项试验陆续发表 → 2023-11 FDA 批准器械，纳入临床可选方案 → 2026-11-30 FDA 批准桡动脉入路导管 Symplicity Spyral+（无新临床数据）。',
     sourceLinks: [
      { label: 'SPYRAL HTN-ON MED（Lancet 2022）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/35390320/' },
      { label: 'RADIANCE-HTN SOLO（Lancet 2018）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/29803590/' },
    ], },
  { id: 't23', trial: 'CORALreef Extension', drug: 'Enlicitide', phase: 'III期延长', indication: '高胆固醇血症（完成 CORALreef Lipids / HeFH / AddOn 者）', endpoint: '长期安全性与 LDL-C 等指标较原试验基线变化', status: '进行中（中期结果已公布）', result: '中期分析（2,774 人）：延长研究第 8 周 LDL-C 较原试验基线 -57.5%，降幅持续至 104 周；因不良事件停药率 1.6%，无药物相关严重不良事件（AHA 2026）', nct: 'NCT06492291', changeLog: '2026-11 AHA 2026 年会公布中期分析：2,774 人入组，LDL-C 降幅持续至 104 周 → 3 年延长研究继续进行中。',
    sourceLinks: [
      { label: 'AJMC 报道（2026-11-02）', url: 'https://www.ajmc.com/view/enlicitide-ldl-c-lowering-holds-across-risk-levels-up-to-2-years' },
      { label: 'ClinicalTrials.gov NCT06492291', url: 'https://clinicaltrials.gov/study/NCT06492291' },
    ], },
  { id: 't25', trial: 'Heart-2', drug: 'VERVE-102', phase: 'I期', indication: '杂合子家族性高胆固醇血症或早发冠心病', endpoint: 'PCSK9 与 LDL-C 变化及安全性', status: '进行中（中期结果已公布）', result: '35 人：最高剂量组 PCSK9 -88%、LDL-C -62%（绝对值 -78 mg/dL）；15 人随访 ≥1 年降幅持续；无剂量限制性毒性（NEJM 2026-05-25）', nct: 'NCT06164730', changeLog: '2026-05-25 I期中期结果发表于 NEJM：单次给药后 LDL-C 降幅最高 62%，随访 ≥1 年效果持续；15 年长期随访进行中。',
    sourceLinks: [
      { label: 'Heart-2（NEJM 2026）', url: 'https://www.nejm.org/doi/abs/10.1056/NEJMoa2601283' },
      { label: 'ClinicalTrials.gov NCT06164730', url: 'https://clinicaltrials.gov/study/NCT06164730' },
    ], },
  { id: 't27', trial: 'ARO-DIMER-PA-1001', drug: 'ARO-DIMER-PA', phase: 'I/IIa 期', indication: '混合型高脂血症', endpoint: '安全性、耐受性及 LDL-C 与甘油三酯变化', status: '进行中（单剂量部分结果已公布）', result: '单剂量递增部分（31 人）：LDL-C -26% 至 -65%，甘油三酯 -56% 至 -78%（AHA 2026）；多剂量递增部分进行中', nct: 'NCT07223658', changeLog: '2026-11-07 AHA 2026 年会 late-breaker 公布单剂量递增部分结果 → 多剂量递增部分进行中，以确定关键试验剂量。',
    sourceLinks: [
      { label: 'Cleveland Clinic ConsultQD（AHA 2026）', url: 'https://consultqd.clevelandclinic.org/one-sirna-can-lower-both-ldl-c-and-triglycerides' },
      { label: 'ClinicalTrials.gov NCT07223658', url: 'https://clinicaltrials.gov/study/NCT07223658' },
    ], },
  { id: 't28', trial: 'HEART-3', drug: 'VERVE-102', phase: 'II期', indication: '已确诊或高危动脉粥样硬化性心血管疾病，需进一步降低 LDL-C', endpoint: '90 天 LDL-C 较基线变化百分比', status: '进行中（招募中）', result: '在研中，尚未公布结果；I期 Heart-2：最高剂量组 LDL-C -62%（NEJM 2026-05-25）', nct: 'NCT07839936', changeLog: '2026-09-24 II期 HEART-3 在 ClinicalTrials.gov 登记并启动招募（175 人）→ 预计 2028-08 完成主要终点评估。',
    sourceLinks: [
      { label: 'ClinicalTrials.gov NCT07839936', url: 'https://clinicaltrials.gov/study/NCT07839936' },
    ], },
  { id: 't29', trial: 'CIN-111 I 期（首次人体）', drug: 'CIN-111', phase: 'I期', indication: '轻中度高血压', endpoint: '血浆 AGT 与血压变化的幅度与持续时间（随访最长 48 周）', status: '进行中', result: '在研中，尚未公布关键结果；企业公告称起始（最低）剂量已见血浆 AGT 显著下降（未披露具体数值）', nct: '', changeLog: '2026-12-15 CinRx / CinPressa 宣布美国 FDA 已批准 IND，随机、安慰剂对照、单次剂量递增 I 期研究已开始给药。',
    sourceLinks: [
      { label: 'CinPressa 公告（2026-12-15）', url: 'https://www.cinpressa.com/news/2026-12-15-cinpressa-launch' },
    ], },
  { id: 't30', trial: 'CORALreef Combination', drug: 'Enlicitide + 瑞舒伐他汀', phase: 'III期', indication: '未治疗高胆固醇血症（基线 LDL-C ≥100 mg/dL）', endpoint: '第 8 周 LDL-C 较基线平均变化百分比', status: '已完成（顶线结果已公布）', result: '996 人：enlicitide 20 mg 联合瑞舒伐他汀 40 / 20 / 10 / 5 mg 各剂量组第 8 周 LDL-C 降幅均优于安慰剂及任一单药，达主要终点与全部关键次要终点，无新的安全性信号；具体降幅数值尚未披露（默沙东公告 2026-12-16）', nct: 'NCT07216482', changeLog: '2026-12-16 默沙东公布顶线结果达主要终点 → 完整结果待学术会议公布并提交监管机构；固定剂量复方评估计划中。',
    sourceLinks: [
      { label: '默沙东公告（2026-12-16）', url: 'https://www.merck.com/news/mercks-lipfendra-enlicitide-coadministered-with-rosuvastatin-met-all-primary-and-key-secondary-endpoints-in-phase-3-coralreef-combination-study-in-adults-with-hypercholesterolemia/' },
      { label: 'ClinicalTrials.gov NCT07216482', url: 'https://clinicaltrials.gov/study/NCT07216482' },
    ], },
  { id: 't31', trial: 'SHASTA-3 / SHASTA-4', drug: 'Plozasiran', phase: 'III期', indication: '重度高甘油三酯血症（甘油三酯 >500 mg/dL）', endpoint: '第 12 个月甘油三酯较基线中位变化', status: '已完成（结果已公布，补充申请审评中）', result: '757 人：plozasiran 25 mg（基线及第 3、6、9 个月给药）第 12 个月甘油三酯中位降幅 SHASTA-3 为 79%、SHASTA-4 为 81%；降至 500 mg/dL 以下者 91% 与 93%（安慰剂 51% 与 50%）；合并分析急性胰腺炎事件率较安慰剂降低 78%（率比 0.22，p=0.008）（NEJM）', nct: '', changeLog: 'SHASTA-3 / SHASTA-4 结果发表于 NEJM → 2026-12-18 美国 FDA 受理重度高甘油三酯血症补充申请并给予优先审评（STAR 试点，PDUFA 目标日期 2027-05-02）。',
    sourceLinks: [
      { label: 'Arrowhead 公告原文（2026-12-18，Business Wire）', url: 'https://www.businesswire.com/news/home/20261218734737/en/Arrowhead-Pharmaceuticals-Announces-U.S.-FDA-Acceptance-of-Plozasiran-Supplemental-New-Drug-Application-with-Priority-Review-and-PDUFA-Goal-Date-of-May-2-2027' },
    ], },
  { id: 't32', trial: 'reAZURE-AMI', drug: 'Laroprovstat + 瑞舒伐他汀（固定剂量复方）', phase: 'III期', indication: '急性心肌梗死住院患者', endpoint: '首次 MACE-PLUS 事件时间（随访最长约 46 个月）', status: '尚未招募（登记状态，2026-11-24）', result: '在研中，尚未公布关键结果；计划入组 10,000 人，对照为常规降脂治疗，预计主要完成 2030-11', nct: 'NCT07956039', changeLog: '2025-03 II 期 PURSUIT 结果在 ACC 年会公布并发表于 JACC（30 mg 组 LDL-C 安慰剂校正降幅 50.7%）→ III 期 AZURE / reAZURE 项目推进 → 2026-11-24 reAZURE-AMI 结局试验首次登记。',
    sourceLinks: [
      { label: 'ClinicalTrials.gov NCT07956039', url: 'https://clinicaltrials.gov/study/NCT07956039' },
      { label: 'PURSUIT 试验（JACC 2025）', url: 'https://www.sciencedirect.com/science/article/pii/S0735109725059078' },
    ], },
  { id: 't33', trial: 'CREDIT-5', drug: '托莱西单抗（信必乐®）', phase: 'III期', indication: '非家族性高胆固醇血症 / 混合型血脂异常（一线单药）', endpoint: '12 周 LDL-C 较基线变化百分比', status: '已完成（新适应症申请已获 NMPA 受理）', result: '198 人：12 周 LDL-C 较基线下降 65.19%（150 mg 每两周）与 64.01%（450 mg 每四周），安慰剂组 -6.61% 与 -4.31%（p<0.0001）；非 HDL-C、ApoB、Lp(a) 显著下降', nct: 'NCT07473960', changeLog: '2026-11-08 III期达主要终点（信达生物公告）→ 2026-12-22 一线单药新增适应症申请获 NMPA 药审中心受理，受理不等于批准。' },
  { id: 't34', trial: 'BC923 注射液 I 期', drug: 'BC923注射液', phase: 'I期', indication: '高血压（健康成年参与者与轻度高血压患者）', endpoint: '安全性、耐受性、药代动力学和药效学', status: '进行中（2026-12 正式开展）', result: '在研中，尚未公布关键结果；公告未披露样本量与剂量', nct: '', changeLog: '2026-10 获中国 NMPA《药物临床试验批准通知书》（10-29 披露，公告编号 2026-150）→ 2026-12-24 步长制药公告获北京友谊医院伦理审查同意，随机、双盲、安慰剂对照 I 期研究正式开展。',
    sourceLinks: [
      { label: '步长制药公告原文（2026-12-24）· 凤凰网转载', url: 'https://feng.ifeng.com/c/8z8NKgnI3f5' },
    ], },
  { id: 't35', trial: 'BEBT-706 临床试验申请', drug: 'BEBT-706注射液', phase: '临床试验申请受理', indication: '脂蛋白(a)水平升高且 LDL-C 高于个体治疗目标的成年患者', endpoint: '公告未披露（尚待 NMPA 临床试验批准）', status: '已受理（2026-12，受理号 CXHL2601648）', result: '在研中，尚未公布关键结果；仅有非临床数据：人源化基因工程小鼠单次 10 mg/kg 后血清 Lp(a) 与 PCSK9 最大降幅均不低于 93%', nct: '', changeLog: '2026-12-25 必贝特披露 BEBT-706 临床试验申请获中国 NMPA 受理（公告编号 2026-041，受理号 CXHL2601648）→ 受理不等于临床试验批准，尚需获批后才能开展研究。',
    sourceLinks: [
      { label: '必贝特公告原文（2026-12-25，公告编号 2026-041）· 巨潮资讯', url: 'https://www.cninfo.com.cn/new/disclosure/detail?plate=sse&orgId=9900056244&stockCode=688759&announcementId=1225747613&announcementTime=2026-12-25%2008:00' },
    ], },
  { id: 't36', trial: 'HDY015 II 期（QCZ484 + 英克司兰）', drug: 'HDY015（QCZ484 + 英克司兰）', phase: 'II期', indication: '原发性高血压合并高胆固醇血症', endpoint: '药效学、安全性和耐受性（联合 vs 各单药 vs 安慰剂）', status: '招募中（2026-05-29 启动，预计 2028-01-28 完成）', result: '在研中，尚未公布关键结果；计划入组 120 人，第 1 天各给药一次，研究最长 12 个月', nct: 'NCT07610278', changeLog: '2026-05-29 II 期研究启动 → 2026-12-18 登记页更新，状态为招募中；QCZ484 首次人体研究数据已于 ESC 2026 公布（AGT 抑制 >90%、降压持续至 6 个月）。',
    sourceLinks: [
      { label: '诺华临床试验页 NCT07610278（2026-12-18 更新）', url: 'https://www.novartis.com/clinicaltrials/study/nct07610278' },
    ], },
  { id: 't37', trial: 'ADD-VANTAGE 等四项 pelacarsen III 期研究', drug: 'Pelacarsen', phase: 'III期', indication: '已确诊 ASCVD 且 Lp(a) 升高（及延长研究人群）', endpoint: 'ADD-VANTAGE：第 6 个月 Lp(a) 变化；三项延长：长期安全性与耐受性', status: '已终止（2026-11 至 12 月登记更新）', result: '四项均由申办方在 Lp(a)HORIZON 未达主要终点后终止，未公布新的疗效结果：ADD-VANTAGE 246 人（NCT06813911）、HORIZON 开放标签延长 4,309 人（NCT07517263）、滚动延长 322 人（NCT06875973）、血浆分离置换开放标签延长 41 人（NCT05900141）', nct: 'NCT06813911 / NCT07517263 / NCT06875973 / NCT05900141', changeLog: '2026-11-07 Lp(a)HORIZON 完整结果公布、主要终点未达到（HR 1.02）→ 2026-11-10、11-27、12-18、12-28 四项研究登记陆续更新为已终止，终止原因均为 HORIZON 未达主要终点。',
    sourceLinks: [
      { label: 'ClinicalTrials.gov NCT06813911（ADD-VANTAGE，已终止）', url: 'https://clinicaltrials.gov/study/NCT06813911' },
      { label: 'ClinicalTrials.gov NCT07517263（HORIZON 延长，已终止）', url: 'https://clinicaltrials.gov/study/NCT07517263' },
      { label: 'ClinicalTrials.gov NCT06875973（滚动延长，已终止）', url: 'https://clinicaltrials.gov/study/NCT06875973' },
      { label: 'ClinicalTrials.gov NCT05900141（开放标签延长，已终止）', url: 'https://clinicaltrials.gov/study/NCT05900141' },
    ], },
];


// ---------------- 医学证据分析 ----------------
export const EVIDENCE_SBP = [
  { drug: 'Baxdrostat 2 mg（BaxHTN）', population: '未控制 / 难治性高血压', result: '安慰剂校正 -9.8 mmHg（12 周诊室 SBP）', type: '替代终点', source: 'NEJM 2025',
    sourceLinks: [
      { label: 'BaxHTN（NEJM 2025）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/40888730/' },
    ], },
  { drug: 'Lorundrostat 50 mg（Launch-HTN）', population: '未控制 / 难治性高血压', result: '安慰剂校正 -8.9 mmHg（6 周自动诊室 SBP，主要终点）；12 周 -11.6 mmHg', type: '替代终点', source: 'JAMA 2025；FDA 批准公告（2026-12-21）',
    sourceLinks: [
      { label: 'Launch-HTN（JAMA 2025）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/40587141/' },
      { label: 'FDA 批准公告（2026-12-21）· GlobeNewswire', url: 'https://www.morningstar.com/news/globe-newswire/9899633/fda-approves-mineralys-therapeutics-lohypto-lorundrostat-for-adults-with-hypertension-not-adequately-controlled-on-other-antihypertensive-medications' },
    ], },
  { drug: 'Zilebesiran 300 mg（KARDIA-1）', population: '轻中度高血压', result: '安慰剂校正 -16.7 mmHg（3 个月 24 h 动态 SBP）', type: '替代终点', source: 'JAMA 2024',
    sourceLinks: [
      { label: 'KARDIA-1（JAMA 2024）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/38363577/' },
    ], },
  { drug: 'Zilebesiran 300 mg（KARDIA-3）', population: '未控制高血压合并心血管疾病或高危（加用）', result: '安慰剂校正 -5.0 mmHg（3 个月诊室 SBP）；因多重性校正未达到预设统计学显著性', type: '替代终点', source: 'Roche / Alnylam 公告（2025-08-30）',
    sourceLinks: [
      { label: 'KARDIA-3（ESC 2025）· Roche / Alnylam 公告', url: 'https://www.roche.com/media/releases/med-cor-2025-08-30' },
      { label: 'ClinicalTrials.gov NCT06272487', url: 'https://clinicaltrials.gov/study/NCT06272487' },
    ], },
  { drug: 'Aprocitentan（PRECISION）', population: '难治性高血压', result: '安慰剂校正约 -3.8 mmHg（4 周诊室 SBP）', type: '替代终点', source: 'Lancet 2022',
    sourceLinks: [
      { label: 'PRECISION（Lancet 2022）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/36356632/' },
    ], },
  { drug: '肾去神经术（SPYRAL / RADIANCE）', population: '难治性 / 轻中度高血压', result: '较对照组多降约 5–10 mmHg（诊室 SBP）', type: '替代终点', source: 'SPYRAL HTN-ON MED、RADIANCE-HTN',
    sourceLinks: [
      { label: 'SPYRAL HTN-ON MED（Lancet 2022）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/35390320/' },
      { label: 'RADIANCE-HTN SOLO（Lancet 2018）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/29803590/' },
    ], },
  { drug: '常用单药（ACEI / ARB / CCB / 利尿剂）', population: '高血压', result: '平均降收缩压约 10 mmHg', type: '替代终点', source: '荟萃分析；《中国高血压防治指南（2024 年修订版）》',
    sourceLinks: [
      { label: '中国高血压防治指南（2024年）· PubMed检索', url: 'https://pubmed.ncbi.nlm.nih.gov/?term=%E4%B8%AD%E5%9B%BD%E9%AB%98%E8%A1%80%E5%8E%8B%E9%98%B2%E6%B2%BB%E6%8C%87%E5%8D%97+2024' },
    ], },
];

export const EVIDENCE_LDL = [
  { drug: '高强度他汀', result: 'LDL-C 降幅 ≥ 50%', note: '一线基础治疗', source: '《中国血脂管理指南（2023 年）》',
    sourceLinks: [
      { label: '中国血脂管理指南（2023年）· PubMed检索', url: 'https://pubmed.ncbi.nlm.nih.gov/?term=%E4%B8%AD%E5%9B%BD%E8%A1%80%E8%84%82%E7%AE%A1%E7%90%86%E6%8C%87%E5%8D%97+2023' },
    ], },
  { drug: '依折麦布（单药）', result: 'LDL-C 降幅约 18%–25%', note: '常与他汀联用', source: '药品说明书；IMPROVE-IT',
    sourceLinks: [
      { label: 'IMPROVE-IT（NEJM 2015）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/26039521/' },
    ], },
  { drug: 'PCSK9 单抗（依洛尤 / 阿利西尤）', result: 'LDL-C 降幅约 50%–60%', note: '皮下注射，两周或一月一次', source: 'FOURIER、ODYSSEY OUTCOMES',
    sourceLinks: [
      { label: 'FOURIER（NEJM 2017）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/28304224/' },
      { label: 'ODYSSEY OUTCOMES（NEJM 2018）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/30403574/' },
    ], },
  { drug: '英克司兰（siRNA）', result: 'LDL-C 降幅约 50%', note: '维持期半年注射一次', source: 'ORION-10 / ORION-11（NEJM 2020）',
    sourceLinks: [
      { label: 'ORION-10/11（NEJM 2020）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/32187462/' },
    ], },
  { drug: '贝派地酸', result: 'LDL-C 降幅约 21%（6 个月）', note: '他汀不耐受人群', source: 'CLEAR Outcomes（NEJM 2023）',
    sourceLinks: [
      { label: 'CLEAR Outcomes（NEJM 2023）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/36876740/' },
    ], },
  { drug: '依维那库单抗', result: 'LDL-C 降幅约 49%（HoFH）', note: '纯合子家族性高胆固醇血症', source: 'ELIPSE（NEJM 2020）',
    sourceLinks: [
      { label: 'ELIPSE（NEJM 2020）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/32813947/' },
    ], },
  { drug: 'Obicetrapib（Ubeslo）', result: 'LDL-C 降幅约 40%', note: '已在欧盟（2026-09-21）与英国（2026-11-26）获批上市；III期结局试验 PREVAIL 进行中', source: 'BROOKLYN / BROADWAY',
    sourceLinks: [
      { label: 'BROOKLYN（Nat Med 2026）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/41760952/' },
    ], },
  { drug: 'VERVE-102（基因编辑）', result: 'LDL-C 降幅最高 62%（I期，最高剂量组）', note: '单次给药，效果持续 ≥1 年；II期 HEART-3 进行中（175 人），尚无心血管结局数据', source: 'Heart-2（NEJM 2026）',
    sourceLinks: [
      { label: 'Heart-2（NEJM 2026）', url: 'https://www.nejm.org/doi/abs/10.1056/NEJMoa2601283' },
    ], },
  { drug: '莱达西贝普（LEROCHOL®）', result: 'LDL-C 降幅持续 ≥60%', note: '每月一次皮下注射，可室温保存 3 个月；美国已上市（2025-12-12），中国审评中；尚无心血管结局数据', source: '云顶新耀公告（2026-12-04）',
    sourceLinks: [
      { label: '云顶新耀公告（2026-12-04）· 官网', url: 'https://www.everestmedicines.com/news/everest-medicines-announces-china-nmpa/0e0bb668-6f7b-4ca7-bff3-20fe380ed3af' },
    ], },
  { drug: 'ARO-DIMER-PA（双靶点 siRNA）', result: 'LDL-C 降幅 26%–65%，甘油三酯降幅 56%–78%（I期单剂量）', note: '首个同时沉默 PCSK9 与 APOC3 的 siRNA；多剂量部分进行中，尚无心血管结局数据', source: 'AHA 2026',
    sourceLinks: [
      { label: 'Cleveland Clinic ConsultQD（AHA 2026）', url: 'https://consultqd.clevelandclinic.org/one-sirna-can-lower-both-ldl-c-and-triglycerides' },
    ], },
  { drug: 'Laroprovstat（口服小分子 PCSK9 抑制剂）', result: 'LDL-C 安慰剂校正降幅最高 50.7%（II 期，30 mg，12 周，他汀基础上）', note: '每日一次、无进食限制；III 期 AZURE / reAZURE 项目进行中，结局试验 reAZURE-AMI 计划入组 10,000 人，尚无心血管结局数据', source: 'PURSUIT（JACC 2025）',
    sourceLinks: [
      { label: 'PURSUIT 试验（JACC 2025）', url: 'https://www.sciencedirect.com/science/article/pii/S0735109725059078' },
      { label: 'ClinicalTrials.gov NCT07956039', url: 'https://clinicaltrials.gov/study/NCT07956039' },
    ], },
];

export const EVIDENCE_MACE = [
  { drug: '依洛尤单抗（FOURIER）', result: 'HR 0.85', note: '主要心血管事件风险下降约 15%', source: 'NEJM 2017',
    sourceLinks: [
      { label: 'FOURIER（NEJM 2017）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/28304224/' },
    ], },
  { drug: '依洛尤单抗（VESALIUS-CV）', result: 'HR 0.75（三组分）/ 0.81（四组分）', note: '无心梗/卒中史的高危人群一级预防；2026-10-09 FDA 扩大适应证', source: 'NEJM 2026',
    sourceLinks: [
      { label: 'VESALIUS-CV（NEJM 2026）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/41211925/' },
    ], },
  { drug: '阿利西尤单抗（ODYSSEY OUTCOMES）', result: 'HR 0.85', note: '主要心血管事件风险下降约 15%', source: 'NEJM 2018',
    sourceLinks: [
      { label: 'ODYSSEY OUTCOMES（NEJM 2018）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/30403574/' },
    ], },
  { drug: '贝派地酸（CLEAR Outcomes）', result: 'HR 0.87（四组分）/ 0.85（三组分）', note: '他汀不耐受人群', source: 'NEJM 2023',
    sourceLinks: [
      { label: 'CLEAR Outcomes（NEJM 2023）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/36876740/' },
    ], },
  { drug: '依折麦布 + 他汀（IMPROVE-IT）', result: 'HR 0.936', note: '急性冠脉综合征后', source: 'NEJM 2015',
    sourceLinks: [
      { label: 'IMPROVE-IT（NEJM 2015）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/26039521/' },
    ], },
  { drug: '英克司兰（ORION-4）', result: '达到主要终点（topline，未披露具体数值）', note: '首个 siRNA 疗法的心血管结局证据；完整数据待 2027 年上半年发表', source: '诺华公告 2026-11-23',
    sourceLinks: [
      { label: 'ORION-4 topline 结果 · 诺华公告（2026-11-23）', url: 'https://www.globenewswire.com/news-release/2026/11/23/3408011/0/en/twice-yearly-leqvio-inclisiran-reduced-cardiovascular-event-risk-in-first-outcomes-study-of-an-sirna-therapy-in-ascvd.html' },
      { label: 'ClinicalTrials.gov NCT03705234', url: 'https://clinicaltrials.gov/study/NCT03705234' },
    ], },
  { drug: 'Pelacarsen（Lp(a)HORIZON）', result: 'HR 1.02（未达终点）', note: 'Lp(a) 下降约 78% 但事件未减少', source: 'NEJM 2026-11-07',
    sourceLinks: [
      { label: 'Lp(a)HORIZON（NEJM 2026）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/43001734/' },
    ], },
  { drug: '收缩压每降 10 mmHg（荟萃分析）', result: '主要心血管事件风险比约 0.80', note: '降压治疗的硬终点获益', source: '荟萃分析（Ettehad 等，Lancet 2016）',
    sourceLinks: [
      { label: 'Ettehad 等（Lancet 2016）· PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/26724178/' },
    ], },
];

export const EVIDENCE_NOTE =
  '怎么看这些数字：血压降幅、LDL-C 降幅、达标率属于替代终点——它们能说明药物起效，但不等于直接证明能减少心梗、卒中。' +
  'MACE（主要心血管事件）风险比属于硬终点，直接回答“能不能减少发病”。' +
  '一个药要同时看两类证据：替代终点好、硬终点还没做完的（例如 zilebesiran、olpasiran），结论要等结局试验；' +
  '替代终点好但硬终点未达标的（例如 pelacarsen），要如实记录失败，而不是只写降幅。';
