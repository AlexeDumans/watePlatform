import type {
  Capability,
  Metric,
  PlatformContent,
  ReportItem,
  ReportSnapshot,
  RoleConsoleConfig,
  RoleEntry,
  RoleLink,
  RolePageConfig,
  TechStage,
  VisualizationSnapshot,
} from '../types/platform';

export const metrics: Metric[] = [
  { value: '31+', label: '省域数据治理范围' },
  { value: '3-6个月', label: '承载力预测窗口' },
  { value: 'RAG + SHAP', label: '可解释报告引擎' },
];

export const capabilities: Capability[] = [
  {
    title: '多源数据融合',
    description: '汇聚气象、水利、生态、统计与 IoT 传感器数据，形成统一时空底座。',
    details: ['气象、水文、企业排放与 IoT 数据统一入湖', '自动标注缺测、异常和时间粒度差异', '支撑后续模型训练与报告溯源'],
    iconKey: 'database',
  },
  {
    title: '时空预测分析',
    description: '基于 Graph WaveNet 的多维时空推演能力，输出未来 3-6 个月风险变化。',
    details: ['按流域、城市和监测断面形成预测窗口', '输出风险等级、趋势斜率和置信区间', '可替换为真实模型推理接口'],
    iconKey: 'radar',
  },
  {
    title: '知识图谱增强',
    description: '将地理实体、政策策略与实时指标关联，支撑因果解释与场景推演。',
    details: ['建立河流、断面、排口、政策和企业实体关系', '用于解释风险链路与影响传导路径', '支持 RAG 检索生成可审计依据'],
    iconKey: 'globe',
  },
  {
    title: 'AI 公报生成',
    description: '自动生成带有现状评价、归因分析与治理建议的正式报告视图。',
    details: ['结构化生成现状、主因、建议和附件', '保留模型证据与图谱依据', '支持模拟下载、归档和定期刷新'],
    iconKey: 'fileText',
  },
];

export const techStages: TechStage[] = [
  {
    name: '预测闸门',
    title: '多维时空张量驱动区域级风险预测',
    summary: '以 B/T/N/C 四阶结构承接跨区域、多频率、多指标数据，建立未来趋势感知能力。',
    bullets: [
      '接入年度、月度与实时数据，统一时空粒度',
      '预训练全国样本，针对中原场景进行微调',
      '为地图、趋势图和预警模块输出同源预测数据',
    ],
  },
  {
    name: '推演闸门',
    title: '知识图谱与 SHAP 归因形成可解释闭环',
    summary: '把预测结果映射到实体关系网络中，解释风险为何发生、影响如何传导。',
    bullets: [
      '从公报、政策文本与结构化指标中抽取三元组',
      '结合 SHAP 呈现关键指标对风险等级的贡献度',
      '支持 AI 报告中的因果链条说明和治理建议生成',
    ],
  },
  {
    name: '生态闸门',
    title: '私有化部署与持续训练支撑长期落地',
    summary: '兼顾政务安全、企业隔离和公众开放三类部署诉求，形成可持续演进的前端入口。',
    bullets: [
      '实时数据接入后支持在线微调与季度重训',
      '预留多租户、私有化和脱敏数据展示能力',
      '以统一视觉系统承接官网、平台和开放门户',
    ],
  },
];

export const roles: RoleEntry[] = [
  {
    eyebrow: '政府决策与监管',
    title: '数字孪生政策实验室',
    description: '以区域 GIS 风险地图为主视图，联动政策变量滑块、趋势图与 AI 公报摘要。',
    points: ['风险等级分布地图', 'R9 / R17 场景模拟', '应急调度建议输出'],
    interfaceLabel: '进入政府决策端',
    interfaceHref: '#/government',
    preview: {
      label: '政策模拟',
      value: 'R17 水资源调度',
      signal: '高优先级',
    },
  },
  {
    eyebrow: '企业合规与避险',
    title: '红线预警合规仪表盘',
    description: '围绕 COD、流量和排污负荷构建实时预警界面，突出阈值、原因与动作建议。',
    points: ['实时监测卡片', '强提醒预警层', '园区与企业维度切换'],
    interfaceLabel: '进入企业合规端',
    interfaceHref: '#/enterprise',
    preview: {
      label: '排污阈值',
      value: 'COD 82%',
      signal: '临界预警',
    },
  },
  {
    eyebrow: '开发接口与科研开放',
    title: '脱敏数据 API 门户',
    description: '以开发接口页面承接科研院所、合作方和业务系统的脱敏数据调用需求。',
    points: ['WRCC 评估接口', '开放接口文档', '数据脱敏说明'],
    interfaceLabel: '进入开发接口页',
    interfaceHref: '#/developers',
    preview: {
      label: '开放数据',
      value: '12 类接口',
      signal: '脱敏可用',
    },
  },
];

export const reportItems: ReportItem[] = [
  { label: '现状评价', value: 'II 级均衡，重点关注沿河工业节点波动' },
  { label: '主因归纳', value: 'R20 排放扰动与降水偏低形成双重抬升' },
  { label: '优化建议', value: '提高污水处理率并限制高耗水产业增量' },
];

export const rolePageLinks: RoleLink[] = [
  { label: '政府端', href: '#/government' },
  { label: '企业端', href: '#/enterprise' },
  { label: '开发接口', href: '#/developers' },
];

const quickLinks: RoleLink[] = [
  { label: '政府决策端', href: '#/government' },
  { label: '企业合规端', href: '#/enterprise' },
  { label: '开发接口页', href: '#/developers' },
];

export const rolePages: RolePageConfig[] = [
  {
    slug: 'government',
    kicker: 'Government Command Console',
    title: '政府决策与监管端',
    description: '面向水利、生态环境和发改协同场景，把 WRCC 分级地图、政策变量模拟与 AI 智库公报压缩在同一张指挥页内。',
    heroScore: 74,
    iconKey: 'building',
    metrics: [
      { value: 'I-V', label: 'WRCC 风险分级' },
      { value: '6 省市', label: '中原样板覆盖' },
      { value: '3-6月', label: '政策推演窗口' },
      { value: '12 条', label: '调度建议生成' },
    ],
    workflows: [
      { title: '风险地图', detail: '县市级 WRCC 分布与上下游传播链路。', tag: 'GIS' },
      { title: '政策实验室', detail: 'R9、R17 等变量联动未来风险曲线。', tag: 'Twin' },
      { title: 'AI 智库', detail: '图谱检索与 SHAP 归因生成公报依据。', tag: 'RAG' },
    ],
    sideTitle: '决策摘要',
    sideItems: [
      { label: '当前等级', value: 'III 级预警向 II 级均衡回落' },
      { label: '主导指标', value: 'R20 COD 排放、R17 污水处理率、R1 降水' },
      { label: '部署偏好', value: '政务外网或专网私有化部署' },
    ],
    actions: ['生成专项水资源公报', '推送跨部门调度建议', '沉淀区域策略到知识图谱'],
    quickLinks,
  },
  {
    slug: 'enterprise',
    kicker: 'Enterprise Compliance Desk',
    title: '企业合规与避险端',
    description: '围绕园区、企业和行业三类视角组织实时 IoT 数据，把 COD 红线、取水负荷和灾害避险转成可执行的管理动作。',
    heroScore: 82,
    iconKey: 'factory',
    metrics: [
      { value: '82%', label: 'COD 红线占用' },
      { value: 'T+1', label: '预警响应粒度' },
      { value: '3 类', label: '企业 / 园区 / 行业视角' },
      { value: 'MQTT', label: '传感器接入协议' },
    ],
    workflows: [
      { title: '排污负荷临界', detail: '重点排口 R20 预测上行，建议启动错峰排放。', tag: '强提醒' },
      { title: '资产避险评估', detail: '未来 48 小时降水波动影响低洼厂区。', tag: '生产' },
      { title: '排污权建议', detail: '结合区域承载力生成交易参考区间。', tag: '咨询' },
    ],
    sideTitle: '合规摘要',
    sideItems: [
      { label: '当前状态', value: '园区排放负荷接近橙色阈值' },
      { label: '数据源', value: 'COD 传感器、流量计、企业侧生产台账' },
      { label: '隔离策略', value: '多租户数据隔离与企业私有看板' },
    ],
    actions: ['向负责人推送红线预警', '输出避险停排建议', '形成合规留痕记录'],
    quickLinks,
  },
  {
    slug: 'developers',
    kicker: 'Developer Data Gateway',
    title: '开发接口页面',
    description: '为科研机构、合作厂商和内部系统提供脱敏后的 WRCC 评估、预测窗口、SHAP 归因与空间聚合数据接口。',
    heroScore: 58,
    iconKey: 'braces',
    metrics: [
      { value: '12 类', label: '开放接口目录' },
      { value: 'OAuth2', label: '授权接入方式' },
      { value: 'CSV/JSON', label: '常用数据格式' },
      { value: '县市级', label: '空间聚合粒度' },
    ],
    workflows: [
      { title: '/wrcc/risk-window', detail: '未来 3-6 个月风险等级与置信区间。', tag: 'GET' },
      { title: '/graph/evidence', detail: '图谱证据链、实体关系与报告引用依据。', tag: 'POST' },
      { title: '/iot/sanitized', detail: '脱敏后的实时监测聚合数据。', tag: 'SSE' },
    ],
    sideTitle: '接口摘要',
    sideItems: [
      { label: '开放边界', value: '不暴露企业敏感排口和关键水源地精确坐标' },
      { label: '限流策略', value: '科研令牌与生产令牌分级配额' },
      { label: '联调用途', value: '科研建模、业务系统嵌入、第三方可视化' },
    ],
    actions: ['申请接口令牌', '查看字段字典', '下载脱敏样例数据'],
    quickLinks,
  },
];

export const visualizationSnapshot: VisualizationSnapshot = {
  metrics: [
    { label: '模拟流量', value: '72.4 m³/s', hint: '较昨日 +6.8%' },
    { label: '风险样本', value: '1,248 条', hint: '每 5 秒刷新' },
    { label: '报告引用', value: '36 个依据', hint: '图谱链路可追溯' },
  ],
  forecastBars: [28, 54, 46, 72, 58, 82, 76, 94],
  riskGridCellCount: 18,
};

export const roleConsoles: RoleConsoleConfig = {
  government: {
    initialPolicyLift: 24,
    minimumRiskScore: 36,
    riskReductionFactor: 0.45,
    mapCellCount: 40,
    riskBands: [
      { minScore: 80, label: 'IV 级高压', tone: 'hot' },
      { minScore: 64, label: 'III 级预警', tone: 'cool' },
      { minScore: 0, label: 'II 级均衡', tone: 'cool' },
    ],
    policySliders: [
      { key: 'industry', label: 'R9 产业结构调整' },
      { key: 'treatment', label: 'R17 污水处理率提升', valueOffset: 18 },
    ],
    policyBadges: ['预测窗口 3-6 个月', 'SHAP 主因 R20', '建议生成 12 条'],
  },
  enterprise: {
    defaultScope: '园区',
    scopes: ['企业', '园区', '行业'],
    gaugeValue: '82%',
    signals: [
      { label: 'COD 在线监测', value: '42.8 mg/L', hint: '+8.4%' },
      { label: '取水负荷', value: '71.3%', hint: '接近阈值', scopeAware: true },
      { label: '洪涝避险评分', value: 'B+', hint: '48 小时窗口' },
    ],
  },
  developers: {
    defaultFormat: 'JSON',
    formats: ['JSON', 'CSV'],
    samples: {
      JSON: '{\n  "region": "410100",\n  "window": "2026-05/2026-10",\n  "wrccLevel": "III",\n  "shapTop": ["R20", "R17", "R1"]\n}',
      CSV: 'region,window,wrcc_level,shap_top\n410100,2026-05/2026-10,III,R20|R17|R1\n411300,2026-05/2026-10,II,R1|R4|R18',
    },
    features: [
      { label: 'OAuth2 + 私有令牌', iconKey: 'lockKeyhole' },
      { label: '县市级空间脱敏', iconKey: 'shieldCheck' },
      { label: 'JSON / CSV / NetCDF', iconKey: 'databaseZap' },
    ],
  },
};

export const reportSnapshots: ReportSnapshot[] = [
  {
    time: '09:30',
    level: 'II 级均衡',
    reason: 'R20 排放扰动与降水偏低形成双重抬升',
    action: '提高污水处理率并限制高耗水产业增量',
  },
  {
    time: '10:00',
    level: 'II 级偏紧',
    reason: '郑州北部断面流量下降，工业节点负荷短时升高',
    action: '建议启动重点园区错峰排放与上游补水联动',
  },
  {
    time: '10:30',
    level: 'III 级预警',
    reason: '沙颍河支流监测样本异常，叠加未来 48 小时少雨预测',
    action: '建议生成专项公报并推送企业合规端复核',
  },
];

export const platformContent: PlatformContent = {
  landing: {
    metrics,
    capabilities,
    techStages,
    roles,
    rolePageLinks,
  },
  visualization: visualizationSnapshot,
  rolePages,
  roleConsoles,
  reportSnapshots,
};
