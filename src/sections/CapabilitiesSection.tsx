import { SectionTitle } from '../components/common/SectionTitle';
import { getPlatformIcon } from '../data/iconRegistry';
import type { Capability } from '../types/platform';

export function CapabilitiesSection({ capabilities }: { capabilities: Capability[] }) {
  return (
    <section id="capabilities" className="snap-page px-5 py-20 sm:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col justify-center">
        <SectionTitle
          kicker="Platform Capabilities"
          title="让官网首页直接承接产品能力，而不是只停留在宣传层"
          description="界面按设计文档拆成稳定的模块化区块，让数据接入、模型预测、知识图谱和报告生成在同一视觉系统中连续出现。"
        />
        <div className="mt-12 grid items-start gap-5 lg:grid-cols-4">
          {capabilities.map((item) => {
            const CapabilityIcon = getPlatformIcon(item.iconKey);

            return (
              <article
                key={item.title}
                className="group panel min-h-[270px] origin-center cursor-default overflow-hidden p-6 transition duration-300 hover:-translate-y-3 hover:scale-[1.04] hover:border-tide/45 hover:shadow-glow focus-within:-translate-y-3 focus-within:scale-[1.04]"
                tabIndex={0}
              >
                <div className="inline-flex rounded-2xl border border-white/10 bg-white/5 p-3 text-tide transition duration-300 group-hover:bg-tide/10">
                  <CapabilityIcon size={20} />
                </div>
                <h3 className="mt-6 font-title text-2xl text-foam">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-mist/72">{item.description}</p>
                <div className="mt-5 max-h-0 space-y-2 overflow-hidden opacity-0 transition-all duration-300 group-hover:max-h-44 group-hover:opacity-100 group-focus:max-h-44 group-focus:opacity-100">
                  {item.details.map((detail) => (
                    <p key={detail} className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2 text-xs leading-5 text-mist/72">
                      {detail}
                    </p>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
