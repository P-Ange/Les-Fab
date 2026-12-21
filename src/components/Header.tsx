import { useEffect, useState } from 'react';
import { Link2, Menu, Wrench, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { PWAInstallButton } from './PWAInstallButton';

import type { SiteUiTexts } from '../shared/siteContent';

interface HeaderProps {
  brandName: string;
  logoInkSrc?: string;
  uiTexts: SiteUiTexts;
  isAppInstalled: boolean;
  onTriggerInstall: () => void;
  onOpenQuickAccess: (tab: 'outils' | 'liens') => void;
}

/**
 * Mobile-first coral-salmon sticky header featuring the mandatory Les F.A.B.
 * logo badge, clear Installer App button, two distinct quick-access buttons
 * (Outils / Liens), a compact mobile menu drawer (≥44px touch targets), and a
 * crisp 3-zone top bar on desktop.
 */
export function Header({
  brandName,
  logoInkSrc,
  uiTexts,
  isAppInstalled,
  onTriggerInstall,
  onOpenQuickAccess,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: '#equipes', label: uiTexts.navEquipesLabel },
    { href: '#parcours', label: uiTexts.navParcoursLabel },
    { href: '#formation', label: uiTexts.navFormationLabel },
    { href: '#visio', label: uiTexts.navVisioLabel },
  ];

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const handleMobileNav = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F1D1C8] border-b-2 border-[#1A1111] text-[#1A1111]">
      <div className="max-w-[1280px] mx-auto px-2.5 sm:px-5 md:px-8 h-14 md:h-16 flex items-center justify-between gap-2 md:gap-8">
        {/* Zone 1: Mandatory Les F.A.B. logo badge */}
        <a
          href="#accueil"
          onClick={handleMobileNav}
          aria-label={brandName}
          className="inline-flex items-center shrink-0"
        >
          <BrandMark variant="header" logoInkSrc={logoInkSrc} />
        </a>

        {/* Zone 2: Desktop single-line nav links */}
        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-7 text-[12px] font-extrabold tracking-[0.06em] uppercase"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-pop-link whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Install App button + Two distinct category buttons (Outils / Liens) + Mobile hamburger */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <PWAInstallButton
            uiTexts={uiTexts}
            isInstalled={isAppInstalled}
            onTriggerInstall={onTriggerInstall}
          />

          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onOpenQuickAccess('liens');
            }}
            className="pop-btn bg-[#D3A192] text-[#1A1111] px-2.5 sm:px-3.5 h-9 sm:h-10 rounded-lg text-[10.5px] sm:text-[11px] md:text-[12px] font-extrabold tracking-[0.04em] uppercase inline-flex items-center gap-1 sm:gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Link2 className="w-3.5 h-3.5 stroke-[2.5] hidden sm:inline-block" aria-hidden="true" />
            <span>{uiTexts.headerLinksButton}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onOpenQuickAccess('outils');
            }}
            className="pop-btn bg-[#FDF7F4] text-[#1A1111] px-2.5 sm:px-3.5 h-9 sm:h-10 rounded-lg text-[10.5px] sm:text-[11px] md:text-[12px] font-extrabold tracking-[0.04em] uppercase inline-flex items-center gap-1 sm:gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Wrench className="w-3.5 h-3.5 stroke-[2.5] hidden sm:inline-block" aria-hidden="true" />
            <span>{uiTexts.headerToolsButton}</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu de navigation'}
            className="md:hidden pop-btn bg-[#FDF7F4] text-[#1A1111] w-9 h-9 rounded-lg inline-flex items-center justify-center shrink-0 cursor-pointer"
          >
            {menuOpen ? (
              <X className="w-5 h-5 stroke-[2.5]" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5 stroke-[2.5]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile slide-down navigation menu */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Navigation mobile"
          className="md:hidden bg-[#FDF7F4] border-t-2 border-[#1A1111] px-3.5 py-3 space-y-2 shadow-[0_6px_0_rgba(26,17,17,0.18)]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleMobileNav}
              className="pop-btn bg-[#FDF7F4] text-[#1A1111] rounded-lg px-4 min-h-[46px] flex items-center justify-between text-[13px] font-extrabold uppercase tracking-[0.05em]"
            >
              <span>{item.label}</span>
              <span aria-hidden="true" className="text-[#3E2A2A]">→</span>
            </a>
          ))}
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenQuickAccess('liens');
              }}
              className="pop-btn bg-[#D3A192] text-[#1A1111] rounded-lg px-3 min-h-[46px] flex items-center justify-center gap-1.5 text-[12.5px] font-extrabold uppercase tracking-[0.05em] cursor-pointer"
            >
              <Link2 className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
              <span>{uiTexts.headerLinksButton}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenQuickAccess('outils');
              }}
              className="pop-btn bg-[#FDF7F4] text-[#1A1111] rounded-lg px-3 min-h-[46px] flex items-center justify-center gap-1.5 text-[12.5px] font-extrabold uppercase tracking-[0.05em] cursor-pointer"
            >
              <Wrench className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
              <span>{uiTexts.headerToolsButton}</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
