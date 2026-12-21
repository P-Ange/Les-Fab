import { useEffect, useState } from 'react';
import { AdminPortal } from './components/admin/AdminPortal';
import { EcosystemSection } from './components/EcosystemSection';
import { Footer } from './components/Footer';
import { FormationAndLaunchSection } from './components/FormationAndLaunchSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InstallAppSection } from './components/InstallAppSection';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PWAInstallModal } from './components/PWAInstallModal';
import { QuickAccessBubble } from './components/QuickAccessBubble';
import { StepsTimelineSection } from './components/StepsTimelineSection';
import { TelegramVideoModal } from './components/TelegramVideoModal';
import { usePWAInstall } from './hooks/usePWAInstall';
import {
  isSupabaseConfigured,
  loadPublishedContentFromSupabase,
} from './lib/supabase';
import {
  createDefaultSiteContent,
  mergeWithDefaultContent,
  type SiteContent,
} from './shared/siteContent';
import {
  DEFAULT_ONBOARDING_STATE,
  calculateProgress,
  loadOnboardingState,
  saveOnboardingState,
  toggleNumberInList,
  toggleStringInList,
  type OnboardingState,
} from './utils/onboardingLogic';

const SITE_CONTENT_CACHE_KEY = 'fabs_site_content_cache_v1';

interface CachedContentPayload {
  content: SiteContent;
  updatedAt: string | null;
}

function loadCachedSiteContent(): CachedContentPayload | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(SITE_CONTENT_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as {
      content?: Partial<SiteContent>;
      updatedAt?: string | null;
    };
    if (!parsed || typeof parsed !== 'object' || !parsed.content) return null;
    return {
      content: mergeWithDefaultContent(parsed.content),
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : null,
    };
  } catch {
    return null;
  }
}

function saveCachedSiteContent(content: SiteContent, updatedAt: string | null): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      SITE_CONTENT_CACHE_KEY,
      JSON.stringify({ content, updatedAt })
    );
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

function isAdminPath(pathname: string): boolean {
  return pathname === '/admin' || pathname.startsWith('/admin/');
}

export default function App() {
  const [cachedInitial] = useState<CachedContentPayload | null>(() =>
    loadCachedSiteContent()
  );
  const [state, setState] = useState<OnboardingState>(() => loadOnboardingState());
  const [content, setContent] = useState<SiteContent>(
    () => cachedInitial?.content ?? createDefaultSiteContent()
  );
  const [contentUpdatedAt, setContentUpdatedAt] = useState<string | null>(
    () => cachedInitial?.updatedAt ?? null
  );
  const [isContentLoaded, setIsContentLoaded] = useState<boolean>(() =>
    Boolean(cachedInitial)
  );
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(() =>
    typeof window !== 'undefined' ? isAdminPath(window.location.pathname) : false
  );

  const [scrollY, setScrollY] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isTelegramVideoOpen, setIsTelegramVideoOpen] = useState(false);
  const [isInstallGuideOpen, setIsInstallGuideOpen] = useState(false);
  const [isQuickAccessOpen, setIsQuickAccessOpen] = useState(false);
  const [quickAccessTab, setQuickAccessTab] = useState<'outils' | 'liens'>('liens');
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();

  useEffect(() => {
    saveOnboardingState(state);
  }, [state]);

  // Load persisted site content from Supabase (Netlify mode) or PostgreSQL API (AI Studio mode)
  useEffect(() => {
    let cancelled = false;
    const fetchContent = async () => {
      try {
        if (isSupabaseConfigured) {
          const data = await loadPublishedContentFromSupabase();
          if (!cancelled) {
            setContent(data.content);
            setContentUpdatedAt(data.updatedAt);
            saveCachedSiteContent(data.content, data.updatedAt);
          }
          return;
        }
        const res = await fetch('/api/content', { cache: 'no-store' });
        if (!res.ok) return;
        const json = (await res.json()) as {
          content?: Partial<SiteContent>;
          updatedAt?: string | null;
        };
        if (!cancelled && json.content) {
          const merged = mergeWithDefaultContent(json.content);
          const nextUpdatedAt = json.updatedAt ?? null;
          setContent(merged);
          setContentUpdatedAt(nextUpdatedAt);
          saveCachedSiteContent(merged, nextUpdatedAt);
        }
      } catch {
        // Retain cached or bundled defaults smoothly if offline
      } finally {
        if (!cancelled) {
          setIsContentLoaded(true);
        }
      }
    };
    void fetchContent();
    return () => {
      cancelled = true;
    };
  }, []);

  // Sync browser tab title with admin-configured pageTitle
  useEffect(() => {
    if (content.branding.pageTitle?.trim()) {
      document.title = content.branding.pageTitle.trim();
    }
  }, [content.branding.pageTitle]);

  // SPA navigation listener for /admin
  useEffect(() => {
    const onPopState = () => {
      setIsAdminRoute(isAdminPath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (isAdminRoute) return;
    let ticking = false;
    const updateScroll = () => {
      const currentY = window.scrollY || 0;
      const docHeight =
        Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollY(currentY);
      setScrollProgress(Math.min(1, Math.max(0, currentY / docHeight)));
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScroll);
        ticking = true;
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [isAdminRoute]);

  const navigateTo = (path: '/' | '/admin') => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setIsAdminRoute(path === '/admin');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  if (isAdminRoute) {
    return (
      <AdminPortal
        publishedContent={content}
        updatedAt={contentUpdatedAt}
        onContentSaved={(nextContent, nextUpdatedAt) => {
          const merged = mergeWithDefaultContent(nextContent);
          setContent(merged);
          setContentUpdatedAt(nextUpdatedAt);
          setIsContentLoaded(true);
          saveCachedSiteContent(merged, nextUpdatedAt);
        }}
        onExitAdmin={() => navigateTo('/')}
      />
    );
  }

  const progress = calculateProgress(state.completedSteps, content.steps.length);

  const handleToggleStep = (stepId: number) => {
    setState((prev) => ({
      ...prev,
      completedSteps: toggleNumberInList(prev.completedSteps, stepId),
    }));
  };

  const handleToggleModule = (moduleId: string) => {
    setState((prev) => {
      const nextModules = toggleStringInList(prev.completedModules, moduleId);
      const allDone = nextModules.length === content.formationModules.length;
      const hasStep8 = prev.completedSteps.includes(8);
      let nextSteps = prev.completedSteps;
      if (allDone && !hasStep8) {
        nextSteps = toggleNumberInList(prev.completedSteps, 8);
      }
      return {
        ...prev,
        completedModules: nextModules,
        completedSteps: nextSteps,
      };
    });
  };

  const handleTogglePrintItem = (item: string) => {
    setState((prev) => ({
      ...prev,
      completedPrintItems: toggleStringInList(prev.completedPrintItems, item),
    }));
  };

  const handleSaveCustomLink = (itemId: string, url: string) => {
    setState((prev) => ({
      ...prev,
      customLinks: { ...prev.customLinks, [itemId]: url },
    }));
  };

  const handleOpenQuickAccess = (tab?: 'outils' | 'liens') => {
    if (tab) setQuickAccessTab(tab);
    setIsQuickAccessOpen(true);
  };

  const handleResetProgress = () => {
    setState({ ...DEFAULT_ONBOARDING_STATE });
  };

  const handleTriggerInstall = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setIsInstallGuideOpen(true);
  };

  const installStep = content.steps.find((s) => s.id === 15) ?? content.steps[0];

  return (
    /* Outer Chocolat profond canvas preserving the exact container framing */
    <div className="min-h-screen bg-[#3E2A2A] p-1.5 sm:p-4 md:p-5">
      <div className="max-w-[1320px] mx-auto border-2 border-[#1A1111] bg-[#3E2A2A] overflow-x-clip">
        <Header
          brandName={content.branding.brandName}
          logoInkSrc={content.images.logoInk}
          uiTexts={content.uiTexts}
          isAppInstalled={isInstalled}
          onTriggerInstall={() => void handleTriggerInstall()}
          onOpenQuickAccess={(tab) => handleOpenQuickAccess(tab)}
        />

        <main>
          <HeroSection
            scrollY={scrollY}
            branding={content.branding}
            logoLightSrc={content.images.logoLight}
          />

          <InstallAppSection
            step={installStep}
            uiTexts={content.uiTexts}
            isStepCompleted={state.completedSteps.includes(15)}
            isInstalled={isInstalled}
            onTriggerInstall={() => void handleTriggerInstall()}
            onToggleStep={() => handleToggleStep(15)}
          />

          <EcosystemSection
            scrollProgress={scrollProgress}
            isStepCompleted={state.completedSteps.includes(1)}
            circles={content.circles}
            title={content.branding.ecosystemSectionTitle}
            footerNote={content.branding.ecosystemFooterNote}
            photoSrc={content.images.ecosystemPhoto}
            isMediaReady={isContentLoaded}
            headerLabel={content.uiTexts.step01HeaderLabel}
            buttonTodo={content.uiTexts.step01ButtonTodo}
            buttonDone={content.uiTexts.step01ButtonDone}
            onToggleStep={() => handleToggleStep(1)}
          />

          <StepsTimelineSection
            content={content}
            completedSteps={state.completedSteps}
            customLinks={state.customLinks}
            onToggleStep={handleToggleStep}
            onOpenTelegramVideo={() => setIsTelegramVideoOpen(true)}
            onOpenQuickAccess={handleOpenQuickAccess}
          />

          <FormationAndLaunchSection
            content={content}
            scrollProgress={scrollProgress}
            completedSteps={state.completedSteps}
            completedModules={state.completedModules}
            completedPrintItems={state.completedPrintItems}
            visioNotes={state.visioNotes}
            onToggleStep={handleToggleStep}
            onToggleModule={handleToggleModule}
            onTogglePrintItem={handleTogglePrintItem}
            onChangeVisioNotes={(notes) =>
              setState((prev) => ({ ...prev, visioNotes: notes }))
            }
            onOpenQuickAccess={handleOpenQuickAccess}
          />
        </main>

        <Footer
          completedCount={progress.completed}
          totalSteps={progress.total}
          footerDescription={content.branding.footerDescription}
          logoLightSrc={content.images.logoLight}
          uiTexts={content.uiTexts}
          onResetProgress={handleResetProgress}
          onOpenQuickAccess={handleOpenQuickAccess}
          onOpenAdmin={() => navigateTo('/admin')}
        />
      </div>

      <TelegramVideoModal
        isOpen={isTelegramVideoOpen}
        youtubeUrl={content.links.telegramYoutubeUrl}
        uiTexts={content.uiTexts}
        onClose={() => setIsTelegramVideoOpen(false)}
      />

      <QuickAccessBubble
        isOpen={isQuickAccessOpen}
        activeTab={quickAccessTab}
        items={content.quickAccessItems}
        customLinks={state.customLinks}
        uiTexts={content.uiTexts}
        onClose={() => setIsQuickAccessOpen(false)}
        onChangeTab={setQuickAccessTab}
        onSaveCustomLink={handleSaveCustomLink}
      />

      <PWAInstallModal
        isOpen={isInstallGuideOpen}
        isIOS={isIOS}
        uiTexts={content.uiTexts}
        onClose={() => setIsInstallGuideOpen(false)}
      />

      <OfflineIndicator text={content.uiTexts.offlineBannerText} />
    </div>
  );
}
