import { Smartphone } from 'lucide-react';
import type { SiteUiTexts } from '../shared/siteContent';

interface PWAInstallButtonProps {
  uiTexts: SiteUiTexts;
  isInstalled: boolean;
  onTriggerInstall: () => void;
}

/**
 * Prominent header button allowing visitors to install Les F.A.B. as a
 * full-screen mobile web app (standalone PWA). Automatically hides when
 * already launched in standalone mode.
 */
export function PWAInstallButton({
  uiTexts,
  isInstalled,
  onTriggerInstall,
}: PWAInstallButtonProps) {
  if (isInstalled) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={onTriggerInstall}
      aria-label="Installer l’application sur votre téléphone"
      title="Installer l’application (plein écran)"
      className="pop-btn bg-[#FDF7F4] text-[#1A1111] px-2 sm:px-3.5 h-9 sm:h-10 rounded-lg text-[10px] sm:text-[11px] md:text-[12px] font-extrabold tracking-[0.03em] sm:tracking-[0.04em] uppercase inline-flex items-center gap-1 sm:gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
    >
      <Smartphone className="w-3.5 h-3.5 stroke-[2.5] shrink-0" aria-hidden="true" />
      <span>{uiTexts.headerInstallButton}</span>
    </button>
  );
}
