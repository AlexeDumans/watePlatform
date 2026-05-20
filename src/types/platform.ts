export type Metric = {
  value: string;
  label: string;
};

export type PlatformIconKey =
  | 'braces'
  | 'building'
  | 'database'
  | 'databaseZap'
  | 'factory'
  | 'fileText'
  | 'globe'
  | 'lockKeyhole'
  | 'radar'
  | 'shieldCheck';

export type Capability = {
  title: string;
  description: string;
  details: string[];
  iconKey: PlatformIconKey;
};

export type TechStage = {
  name: string;
  title: string;
  summary: string;
  bullets: string[];
};

export type RoleSlug = 'government' | 'enterprise' | 'developers';

export type RoleLink = {
  label: string;
  href: string;
};

export type RoleEntry = {
  eyebrow: string;
  title: string;
  description: string;
  points: string[];
  interfaceLabel: string;
  interfaceHref: string;
  preview: {
    label: string;
    value: string;
    signal: string;
  };
};

export type WorkflowItem = {
  title: string;
  detail: string;
  tag: string;
};

export type ReportItem = {
  label: string;
  value: string;
};

export type RolePageConfig = {
  slug: RoleSlug;
  kicker: string;
  title: string;
  description: string;
  heroScore: number;
  iconKey: PlatformIconKey;
  metrics: Metric[];
  workflows: WorkflowItem[];
  sideTitle: string;
  sideItems: ReportItem[];
  actions: string[];
  quickLinks: RoleLink[];
};

export type LandingContent = {
  metrics: Metric[];
  capabilities: Capability[];
  techStages: TechStage[];
  roles: RoleEntry[];
  rolePageLinks: RoleLink[];
};

export type VisualizationMetric = {
  label: string;
  value: string;
  hint: string;
};

export type VisualizationSnapshot = {
  metrics: VisualizationMetric[];
  forecastBars: number[];
  riskGridCellCount: number;
};

export type RiskTone = 'cool' | 'hot';

export type RiskBand = {
  minScore: number;
  label: string;
  tone: RiskTone;
};

export type GovernmentConsoleConfig = {
  initialPolicyLift: number;
  minimumRiskScore: number;
  riskReductionFactor: number;
  mapCellCount: number;
  riskBands: RiskBand[];
  policySliders: {
    key: string;
    label: string;
    valueOffset?: number;
  }[];
  policyBadges: string[];
};

export type EnterpriseConsoleConfig = {
  defaultScope: string;
  scopes: string[];
  gaugeValue: string;
  signals: {
    label: string;
    value: string;
    hint: string;
    scopeAware?: boolean;
  }[];
};

export type DeveloperFormat = 'JSON' | 'CSV';

export type DeveloperConsoleConfig = {
  defaultFormat: DeveloperFormat;
  formats: DeveloperFormat[];
  samples: Record<DeveloperFormat, string>;
  features: {
    label: string;
    iconKey: PlatformIconKey;
  }[];
};

export type RoleConsoleConfig = {
  government: GovernmentConsoleConfig;
  enterprise: EnterpriseConsoleConfig;
  developers: DeveloperConsoleConfig;
};

export type ReportSnapshot = {
  time: string;
  level: string;
  reason: string;
  action: string;
};

export type PlatformContent = {
  landing: LandingContent;
  visualization: VisualizationSnapshot;
  rolePages: RolePageConfig[];
  roleConsoles: RoleConsoleConfig;
  reportSnapshots: ReportSnapshot[];
};
