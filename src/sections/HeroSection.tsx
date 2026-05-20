import { Waves } from 'lucide-react';
import { ChinaRiverPulseMap } from '../components/visuals/ChinaRiverPulseMap';
import type { Metric } from '../types/platform';

export function HeroSection({ metrics }: { metrics: Metric[] }) {
  return (
    <section id="home" className="snap-page hero-screen relative overflow-hidden px-5 py-16 sm:px-8 lg:py-20">
      <ChinaRiverPulseMap presentation="background" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_68%_44%,rgba(99,209,216,0.16),transparent_30%),linear-gradient(90deg,rgba(7,16,25,0.92)_0%,rgba(7,16,25,0.7)_36%,rgba(7,16,25,0.16)_72%,rgba(7,16,25,0.64)_100%)]" />

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-9rem)] max-w-7xl flex-col justify-center gap-10">
        <div className="space-y-6">
          <p className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.3em] text-tide/90">
            <Waves size={14} />
            全国水网智能感知入口
          </p>
          <h1 className="font-title text-5xl leading-[0.95] text-foam sm:text-6xl lg:text-7xl">
            让水资源治理
            <span className="mt-3 block text-tide">从数据感知走向智能决策</span>
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-mist/80">
            以全国地图建立空间语境，以中原主要河流的脉冲光流突出治理重点，统一承接官网展示、技术说明、角色场景与 AI 公报输出。
          </p>
        </div>

        <div className="flex flex-wrap gap-4">
          <a className="btn-primary" href="#solutions">
            查看解决方案
          </a>
          <a className="btn-secondary" href="#technology">
            阅读技术路径
          </a>
        </div>

        <MetricGrid className="hidden lg:grid" metrics={metrics} />
      </div>
    </section>
  );
}

function MetricGrid({ className, metrics }: { className?: string; metrics: Metric[] }) {
  return (
    <div className={`${className ?? 'grid'} gap-4 sm:grid-cols-3`}>
      {metrics.map((item) => (
        <article key={item.label} className="panel p-5">
          <p className="font-title text-2xl text-foam">{item.value}</p>
          <p className="mt-2 text-sm leading-6 text-mist/70">{item.label}</p>
        </article>
      ))}
    </div>
  );
}
