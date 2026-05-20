import { ArrowRight } from 'lucide-react';
import type { RoleLink } from '../../types/platform';

const navItems = [
  { href: '#capabilities', label: '能力' },
  { href: '#technology', label: '技术' },
  { href: '#visualization', label: '可视化' },
  { href: '#solutions', label: '场景' },
  { href: '#report', label: '公报' },
];

export function SiteHeader({ rolePageLinks }: { rolePageLinks: RoleLink[] }) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#home" aria-label="返回首页">
          <p className="font-title text-lg uppercase tracking-[0.22em] text-foam">Hydro Nexus</p>
          <p className="text-xs tracking-[0.26em] text-mist/55">WATER INTELLIGENCE PLATFORM</p>
        </a>
        <nav className="hidden gap-6 text-sm text-mist/72 lg:flex">
          {navItems.map((item) => (
            <a key={item.href} className="transition hover:text-foam" href={item.href}>
              {item.label}
            </a>
          ))}
          {rolePageLinks.map((item) => (
            <a key={item.href} className="text-tide/78 transition hover:text-foam" href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a
          className="inline-flex items-center gap-2 rounded-full border border-tide/40 bg-white/5 px-4 py-2 text-sm text-foam transition hover:border-tide/70 hover:bg-white/10"
          href="#report"
        >
          预约演示
          <ArrowRight size={16} />
        </a>
      </div>
    </header>
  );
}
