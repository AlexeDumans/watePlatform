import { ArrowUpRight } from 'lucide-react';
import { SectionTitle } from '../components/common/SectionTitle';
import type { RoleEntry } from '../types/platform';

export function RoleEntrancesSection({ roles }: { roles: RoleEntry[] }) {
  return (
    <section id="solutions" className="snap-page px-5 py-20 sm:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col justify-center">
        <SectionTitle
          kicker="Solutions"
          title="三个角色入口共用一套设计系统，但保留各自的业务语气和信息结构"
          description="政府更强调治理地图和策略模拟，企业更强调告警和阈值，公众科研则强调易读性与开放接口。"
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {roles.map((role, index) => (
            <article key={role.title} className="panel role-card relative overflow-hidden p-6">
              <div className="absolute right-4 top-4 text-[5rem] font-semibold leading-none text-white/[0.04]">0{index + 1}</div>
              <p className="text-xs uppercase tracking-[0.28em] text-tide/75">{role.eyebrow}</p>
              <h3 className="mt-4 font-title text-3xl leading-tight text-foam">{role.title}</h3>
              <p className="mt-4 text-sm leading-7 text-mist/72">{role.description}</p>
              <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-4">
                <p className="text-xs uppercase tracking-[0.22em] text-mist/50">{role.preview.label}</p>
                <div className="mt-3 flex items-end justify-between gap-4">
                  <p className="font-title text-2xl text-foam">{role.preview.value}</p>
                  <span className="rounded-full border border-signal/30 bg-signal/10 px-3 py-1 text-xs text-signal">{role.preview.signal}</span>
                </div>
              </div>
              <div className="mt-6 space-y-3">
                {role.points.map((point) => (
                  <div key={point} className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-mist/72">
                    {point}
                  </div>
                ))}
              </div>
              <a className="mt-6 inline-flex items-center gap-2 text-sm text-tide transition hover:text-foam" href={role.interfaceHref}>
                {role.interfaceLabel}
                <ArrowUpRight size={16} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
