import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  FileJson2,
  Gauge,
  MapPinned,
  Network,
  RadioTower,
  SlidersHorizontal,
} from 'lucide-react';
import { getPlatformIcon } from '../data/iconRegistry';
import type { DeveloperFormat, RoleConsoleConfig, RolePageConfig } from '../types/platform';

type RolePageProps = {
  page: RolePageConfig;
  consoleConfig: RoleConsoleConfig;
};

export function RolePage({ page, consoleConfig }: RolePageProps) {
  const [policyLift, setPolicyLift] = useState(consoleConfig.government.initialPolicyLift);
  const [scope, setScope] = useState(consoleConfig.enterprise.defaultScope);
  const [format, setFormat] = useState<DeveloperFormat>(consoleConfig.developers.defaultFormat);
  const PageIcon = getPlatformIcon(page.iconKey);
  const adjustedRisk = Math.max(
    consoleConfig.government.minimumRiskScore,
    page.heroScore - Math.round(policyLift * consoleConfig.government.riskReductionFactor),
  );

  const riskBand = useMemo(() => {
    return (
      consoleConfig.government.riskBands.find((band) => adjustedRisk >= band.minScore) ?? {
        minScore: 0,
        label: '风险状态待更新',
        tone: 'cool' as const,
      }
    );
  }, [adjustedRisk, consoleConfig.government.riskBands]);

  useEffect(() => {
    setPolicyLift(consoleConfig.government.initialPolicyLift);
    setScope(consoleConfig.enterprise.defaultScope);
    setFormat(consoleConfig.developers.defaultFormat);
  }, [consoleConfig, page.slug]);

  return (
    <section className={`role-page role-page--${page.slug} min-h-[calc(100vh-4.75rem)] overflow-hidden px-5 py-8 sm:px-8 lg:py-10`}>
      <div className="mx-auto flex h-full min-h-[calc(100vh-9.75rem)] max-w-7xl flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <a className="inline-flex items-center gap-2 text-sm text-mist/70 transition hover:text-foam" href="#solutions">
            <ArrowLeft size={16} />
            返回主页场景
          </a>
          <div className="flex flex-wrap gap-2">
            {page.quickLinks.map((item) => (
              <a
                key={item.href}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  item.href === `#/${page.slug}`
                    ? 'border-tide/60 bg-tide/12 text-foam'
                    : 'border-white/10 bg-white/[0.04] text-mist/68 hover:border-tide/40 hover:text-foam'
                }`}
                href={item.href}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div className="grid flex-1 gap-5 lg:grid-cols-[0.92fr_1.38fr_0.82fr]">
          <aside className="panel role-hero-panel overflow-hidden p-6">
            <div className="relative z-10">
              <p className="text-xs uppercase tracking-[0.3em] text-tide/80">{page.kicker}</p>
              <h1 className="mt-5 font-title text-4xl leading-tight text-foam xl:text-5xl">{page.title}</h1>
              <p className="mt-5 text-sm leading-7 text-mist/74">{page.description}</p>
              <div className="mt-8 grid grid-cols-2 gap-3">
                {page.metrics.map((metric) => (
                  <div key={metric.label} className="rounded-2xl border border-white/10 bg-white/[0.045] p-4">
                    <p className="break-words font-title text-[1.55rem] leading-tight text-foam">{metric.value}</p>
                    <p className="mt-2 text-xs leading-5 text-mist/56">{metric.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {page.slug === 'government' && (
            <main className="grid gap-5 lg:grid-rows-[1.08fr_0.92fr]">
              <article className="panel role-map-panel overflow-hidden p-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-tide/75">WRCC Risk Map</p>
                    <h2 className="mt-3 font-title text-3xl text-foam">中原六省市风险态势</h2>
                  </div>
                  <StatusPill value={riskBand.label} tone={riskBand.tone} />
                </div>
                <div className="mt-5 grid min-h-[245px] grid-cols-8 gap-2">
                  {Array.from({ length: consoleConfig.government.mapCellCount }).map((_, index) => {
                    const hot = (index + adjustedRisk) % 9 < 3;
                    const watch = (index + adjustedRisk) % 7 < 2;

                    return (
                      <span
                        key={index}
                        className={`map-cell rounded-xl border ${
                          hot
                            ? 'border-signal/45 bg-signal/20 shadow-[0_0_18px_rgba(255,139,93,0.18)]'
                            : watch
                              ? 'border-tide/35 bg-tide/16'
                              : 'border-white/10 bg-white/[0.045]'
                        }`}
                      />
                    );
                  })}
                </div>
              </article>

              <article className="panel p-5">
                <div className="flex items-center gap-3">
                  <SlidersHorizontal className="text-tide" size={19} />
                  <h2 className="font-title text-2xl text-foam">数字孪生政策实验室</h2>
                </div>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {consoleConfig.government.policySliders.map((slider) => {
                    const offset = slider.valueOffset ?? 0;

                    return (
                      <MetricSlider
                        key={slider.key}
                        label={slider.label}
                        value={Math.min(100, policyLift + offset)}
                        onChange={(value) => setPolicyLift(Math.max(0, value - offset))}
                      />
                    );
                  })}
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {consoleConfig.government.policyBadges.map((item) => (
                    <p key={item} className="rounded-2xl border border-white/10 bg-white/[0.035] px-4 py-3 text-sm text-mist/70">
                      {item}
                    </p>
                  ))}
                </div>
              </article>
            </main>
          )}

          {page.slug === 'enterprise' && (
            <main className="grid gap-5 lg:grid-rows-[0.92fr_1.08fr]">
              <article className="panel p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-signal/80">Compliance Monitor</p>
                    <h2 className="mt-3 font-title text-3xl text-foam">R20 排放红线监测</h2>
                  </div>
                  <div className="flex rounded-full border border-white/10 bg-white/[0.04] p-1">
                    {consoleConfig.enterprise.scopes.map((item) => (
                      <button
                        key={item}
                        className={`rounded-full px-4 py-2 text-sm transition ${scope === item ? 'bg-signal/18 text-foam' : 'text-mist/58 hover:text-foam'}`}
                        onClick={() => setScope(item)}
                        type="button"
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mt-6 grid gap-4 sm:grid-cols-[0.72fr_1.28fr]">
                  <div className="relative flex aspect-square items-center justify-center rounded-[2rem] border border-signal/25 bg-signal/10">
                    <div className="absolute inset-5 rounded-full border border-signal/30" />
                    <Gauge className="text-signal" size={46} />
                    <p className="absolute bottom-8 font-title text-4xl text-foam">{consoleConfig.enterprise.gaugeValue}</p>
                  </div>
                  <div className="grid gap-3">
                    {consoleConfig.enterprise.signals.map((signal) => {
                      const label = signal.scopeAware ? `${scope}${signal.label}` : signal.label;

                      return (
                        <div key={label} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
                          <span className="text-sm text-mist/62">{label}</span>
                          <span className="font-title text-xl text-foam">{signal.value}</span>
                          <span className="text-xs text-signal">{signal.hint}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </article>

              <article className="panel p-5">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="text-signal" size={19} />
                  <h2 className="font-title text-2xl text-foam">强提醒预警中心</h2>
                </div>
                <div className="mt-5 grid gap-3">
                  {page.workflows.map((item, index) => (
                    <div key={item.title} className="grid gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-4 sm:grid-cols-[32px_1fr_auto] sm:items-center">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-signal/16 text-sm text-signal">0{index + 1}</span>
                      <div>
                        <p className="text-sm font-medium text-foam">{item.title}</p>
                        <p className="mt-1 text-xs leading-5 text-mist/58">{item.detail}</p>
                      </div>
                      <StatusPill value={item.tag} tone={index === 0 ? 'hot' : 'cool'} />
                    </div>
                  ))}
                </div>
              </article>
            </main>
          )}

          {page.slug === 'developers' && (
            <main className="grid gap-5 lg:grid-rows-[0.9fr_1.1fr]">
              <article className="panel p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-tide/75">Open API Gateway</p>
                    <h2 className="mt-3 font-title text-3xl text-foam">脱敏 WRCC 数据接口</h2>
                  </div>
                  <div className="flex rounded-full border border-white/10 bg-white/[0.04] p-1">
                    {consoleConfig.developers.formats.map((item) => (
                      <button
                        key={item}
                        className={`rounded-full px-4 py-2 text-sm transition ${format === item ? 'bg-tide/18 text-foam' : 'text-mist/58 hover:text-foam'}`}
                        onClick={() => setFormat(item)}
                        type="button"
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
                <pre className="mt-5 min-h-[178px] overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#031018]/80 p-5 text-xs leading-6 text-tide/86">
                  {consoleConfig.developers.samples[format]}
                </pre>
              </article>

              <article className="panel p-5">
                <div className="grid gap-3 sm:grid-cols-3">
                  {page.workflows.map((item) => (
                    <div key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
                      <FileJson2 className="text-tide" size={18} />
                      <p className="mt-4 text-sm font-medium text-foam">{item.title}</p>
                      <p className="mt-2 text-xs leading-5 text-mist/58">{item.detail}</p>
                      <StatusPill value={item.tag} tone="cool" />
                    </div>
                  ))}
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {consoleConfig.developers.features.map((item) => {
                    const Icon = getPlatformIcon(item.iconKey);

                    return (
                      <div key={item.label} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.035] px-4 py-3 text-sm text-mist/70">
                        <Icon className="text-tide" size={18} />
                        {item.label}
                      </div>
                    );
                  })}
                </div>
              </article>
            </main>
          )}

          <aside className="grid gap-5">
            <article className="panel p-5">
              <div className="flex items-center gap-3">
                <PageIcon className="text-tide" size={20} />
                <h2 className="font-title text-2xl text-foam">{page.sideTitle}</h2>
              </div>
              <div className="mt-5 space-y-3">
                {page.sideItems.map((item, index) => (
                  <div key={item.label} className="border-b border-white/10 pb-3 last:border-b-0 last:pb-0">
                    <p className="text-xs uppercase tracking-[0.2em] text-mist/44">0{index + 1}</p>
                    <p className="mt-1 text-sm text-foam">{item.label}</p>
                    <p className="mt-1 text-xs leading-5 text-mist/56">{item.value}</p>
                  </div>
                ))}
              </div>
            </article>

            <article className="panel p-5">
              <div className="flex items-center gap-3">
                {page.slug === 'government' && <MapPinned className="text-signal" size={18} />}
                {page.slug === 'enterprise' && <RadioTower className="text-signal" size={18} />}
                {page.slug === 'developers' && <Network className="text-signal" size={18} />}
                <h2 className="font-title text-xl text-foam">闭环动作</h2>
              </div>
              <div className="mt-4 space-y-3">
                {page.actions.map((action) => (
                  <div key={action} className="flex items-start gap-3 text-sm leading-6 text-mist/70">
                    <CheckCircle2 className="mt-1 shrink-0 text-tide" size={15} />
                    <span>{action}</span>
                  </div>
                ))}
              </div>
            </article>
          </aside>
        </div>
      </div>
    </section>
  );
}

function MetricSlider({ label, value, onChange }: { label: string; value: number; onChange: (value: number) => void }) {
  return (
    <label className="block rounded-2xl border border-white/10 bg-white/[0.035] p-4">
      <span className="flex items-center justify-between text-sm text-mist/68">
        {label}
        <span className="font-title text-xl text-foam">{value}%</span>
      </span>
      <input
        className="mt-4 w-full accent-[#63d1d8]"
        max="100"
        min="0"
        onChange={(event) => onChange(Number(event.target.value))}
        type="range"
        value={value}
      />
    </label>
  );
}

function StatusPill({ value, tone }: { value: string; tone: 'cool' | 'hot' }) {
  return (
    <span
      className={`mt-3 inline-flex w-fit rounded-full border px-3 py-1 text-xs ${
        tone === 'hot' ? 'border-signal/34 bg-signal/12 text-signal' : 'border-tide/34 bg-tide/12 text-tide'
      }`}
    >
      {value}
    </span>
  );
}
