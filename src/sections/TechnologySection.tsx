import { useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { SectionTitle } from '../components/common/SectionTitle';
import type { TechStage } from '../types/platform';

export function TechnologySection({ stages }: { stages: TechStage[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeGate, setActiveGate] = useState(0);

  useEffect(() => {
    let frameId = 0;

    function updateActiveGate() {
      if (frameId) return;
      frameId = window.requestAnimationFrame(() => {
        frameId = 0;
        const section = sectionRef.current;
        if (!section || stages.length === 0) return;

        const rect = section.getBoundingClientRect();
        const scrollableDistance = Math.max(rect.height - window.innerHeight, 1);
        const progress = Math.min(0.999, Math.max(0, -rect.top / scrollableDistance));
        const nextGate = Math.min(stages.length - 1, Math.floor(progress * stages.length));
        setActiveGate((currentGate) => (currentGate === nextGate ? currentGate : nextGate));
      });
    }

    updateActiveGate();
    window.addEventListener('scroll', updateActiveGate, { passive: true });
    window.addEventListener('resize', updateActiveGate);

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', updateActiveGate);
      window.removeEventListener('resize', updateActiveGate);
    };
  }, [stages.length]);

  return (
    <section id="technology" ref={sectionRef} className="tech-scroll-page px-5 sm:px-8">
      <div className="tech-sticky mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-[0.82fr_1.18fr]">
        <div className="space-y-8">
          <SectionTitle
            kicker="Technology Narrative"
            title="把技术方案翻译成用户能看懂、也愿意继续看的界面区块"
            description="采用三级闸门叙事，把数据层、算法层和业务层能力映射到滚动页面中，突出平台的可信性与可落地性。"
          />
          <div className="flex gap-3">
            {stages.map((item, index) => (
              <span
                key={item.name}
                className={`h-1.5 flex-1 rounded-full transition duration-300 ${index === activeGate ? 'bg-tide' : 'bg-white/12'}`}
              />
            ))}
          </div>
        </div>
        <div className="tech-gate-stack">
          {stages.map((item, index) => (
            <article
              key={item.name}
              className={`panel tech-gate-card relative overflow-hidden p-6 sm:p-8 ${
                index === activeGate ? 'tech-gate-card--active' : index < activeGate ? 'tech-gate-card--past' : ''
              }`}
            >
              <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-tide via-tide/40 to-transparent" />
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs uppercase tracking-[0.28em] text-tide/75">
                  0{index + 1} / {item.name}
                </p>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-mist/65">
                  <Sparkles size={14} />
                  技术栈映射区块
                </div>
              </div>
              <h3 className="mt-4 font-title text-3xl leading-tight text-foam">{item.title}</h3>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-mist/72">{item.summary}</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {item.bullets.map((bullet) => (
                  <div key={bullet} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-6 text-mist/70">
                    {bullet}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
