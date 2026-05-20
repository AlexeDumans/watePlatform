import { type ReactNode, useEffect, useMemo } from 'react';
import { SiteFooter } from './components/layout/SiteFooter';
import { SiteHeader } from './components/layout/SiteHeader';
import { useHashRoute } from './hooks/useHashRoute';
import { usePlatformContent } from './hooks/usePlatformContent';
import { AiReportSection } from './sections/AiReportSection';
import { CapabilitiesSection } from './sections/CapabilitiesSection';
import { HeroSection } from './sections/HeroSection';
import { RoleEntrancesSection } from './sections/RoleEntrancesSection';
import { TechnologySection } from './sections/TechnologySection';
import { VisualizationSection } from './sections/VisualizationSection';
import { RolePage } from './pages/RolePage';
import type { PlatformContent, RoleLink } from './types/platform';

function App() {
  const contentState = usePlatformContent();
  const hash = useHashRoute();
  const content = contentState.data;
  const activeRolePage = useMemo(() => content?.rolePages.find((page) => hash === `#/${page.slug}`), [content, hash]);

  useEffect(() => {
    if (activeRolePage || hash.startsWith('#/')) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    window.requestAnimationFrame(() => {
      try {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } catch {
        document.querySelector('#home')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }, [activeRolePage, hash]);

  if (contentState.status === 'loading') {
    return (
      <AppChrome rolePageLinks={[]}>
        <LoadingState />
      </AppChrome>
    );
  }

  if (contentState.status === 'error') {
    return (
      <AppChrome rolePageLinks={[]}>
        <ErrorState message={contentState.error} />
      </AppChrome>
    );
  }

  return (
    <AppContent content={contentState.data} activeRolePage={activeRolePage} />
  );
}

function AppContent({ content, activeRolePage }: { content: PlatformContent; activeRolePage: PlatformContent['rolePages'][number] | undefined }) {
  const { landing, roleConsoles, visualization, reportSnapshots } = content;

  return (
    <AppChrome rolePageLinks={landing.rolePageLinks} showFooter={!activeRolePage}>
      <>
        {activeRolePage ? (
          <RolePage page={activeRolePage} consoleConfig={roleConsoles} />
        ) : (
          <>
            <HeroSection metrics={landing.metrics} />
            <CapabilitiesSection capabilities={landing.capabilities} />
            <TechnologySection stages={landing.techStages} />
            <VisualizationSection snapshot={visualization} />
            <RoleEntrancesSection roles={landing.roles} />
            <AiReportSection snapshots={reportSnapshots} />
          </>
        )}
      </>
    </AppChrome>
  );
}

function AppChrome({ children, rolePageLinks, showFooter = true }: { children: ReactNode; rolePageLinks: RoleLink[]; showFooter?: boolean }) {
  return (
    <div className="min-h-screen bg-ink text-mist">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,_rgba(99,209,216,0.18),_transparent_34%),radial-gradient(circle_at_80%_20%,_rgba(255,139,93,0.14),_transparent_28%)]" />
      <SiteHeader rolePageLinks={rolePageLinks} />
      <main className="relative">{children}</main>
      {showFooter && <SiteFooter />}
    </div>
  );
}

function LoadingState() {
  return (
    <section className="flex min-h-[calc(100vh-4.75rem)] items-center justify-center px-5 text-center">
      <p className="rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm text-mist/70">正在加载平台内容...</p>
    </section>
  );
}

function ErrorState({ message }: { message: string }) {
  return (
    <section className="flex min-h-[calc(100vh-4.75rem)] items-center justify-center px-5 text-center">
      <div className="panel max-w-md p-6">
        <p className="font-title text-2xl text-foam">内容加载失败</p>
        <p className="mt-3 text-sm leading-6 text-mist/70">{message}</p>
      </div>
    </section>
  );
}

export default App;
