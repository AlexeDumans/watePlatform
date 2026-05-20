import { Activity, Map, Radar } from 'lucide-react';
import { SectionTitle } from '../components/common/SectionTitle';
import type { VisualizationSnapshot } from '../types/platform';

export function VisualizationSection({ snapshot }: { snapshot: VisualizationSnapshot }) {
  return (
    <section id="visualization" className="snap-page px-5 py-10 sm:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col justify-center">
        <SectionTitle
          kicker="Visualization Layer"
          title="核心可视化用统一组件语言组织，而不是散落的静态图块"
          description="地图、雷达、趋势和告警图形在同一栅格系统中组织，后续可直接替换为 ECharts 或 GIS 实时数据组件。"
        />
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {snapshot.metrics.map((metric) => (
            <div key={metric.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
              <p className="text-xs uppercase tracking-[0.24em] text-tide/70">{metric.label}</p>
              <p className="mt-2 font-title text-2xl text-foam">{metric.value}</p>
              <p className="mt-1 text-xs text-mist/58">{metric.hint}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <article className="panel visualization-card p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-tide/75">GIS Risk Canvas</p>
                <h3 className="mt-3 font-title text-3xl text-foam">区域承载力态势视图</h3>
              </div>
              <Map className="text-tide" />
            </div>
            <div className="mt-6 rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_30%_20%,rgba(99,209,216,0.14),transparent_24%),linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-5">
              <div className="grid min-h-[210px] grid-cols-6 gap-3">
                {Array.from({ length: snapshot.riskGridCellCount }).map((_, index) => (
                  <div
                    key={index}
                    className={`map-cell rounded-[1.5rem] border ${
                      index % 5 === 0
                        ? 'border-signal/40 bg-signal/16'
                        : index % 3 === 0
                          ? 'border-tide/40 bg-tide/14'
                          : 'border-white/10 bg-white/[0.04]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </article>
          <div className="grid gap-5">
            <article className="panel visualization-card p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-tide/75">Subsystem Radar</p>
                  <h3 className="mt-3 font-title text-2xl text-foam">四维平衡雷达</h3>
                </div>
                <Activity className="text-tide" />
              </div>
              <div className="mt-5 flex h-40 items-center justify-center rounded-[2rem] border border-white/10 bg-white/[0.03]">
                <div className="radar-visual" />
              </div>
            </article>
            <article className="panel visualization-card p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-signal/85">Trend Forecast</p>
                  <h3 className="mt-3 font-title text-2xl text-foam">未来窗口趋势</h3>
                </div>
                <Radar className="text-signal" />
              </div>
              <div className="mt-5 flex h-28 items-end gap-3">
                {snapshot.forecastBars.map((height) => (
                  <span key={height} className="trend-bar" style={{ height }} />
                ))}
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
