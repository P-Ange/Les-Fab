import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { MoreVertical, Share, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

import type { SiteUiTexts } from '../shared/siteContent';

interface PWAInstallButtonProps {
  uiTexts: SiteUiTexts;
}

/**
 * Compact header icon button allowing users to install Les F.A.B. as a
 * full-screen mobile web app (standalone PWA). Automatically hides when
 * already launched in standalone mode.
 */
export function PWAInstallButton({ uiTexts }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => {
    if (!showGuide) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowGuide(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showGuide]);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (!accepted) return;
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => void handleClick()}
        aria-label="Installer l’application sur votre téléphone"
        title="Installer l’application (plein écran)"
        className="pop-btn bg-[#FDF7F4] text-[#1A1111] w-9 h-9 sm:w-10 sm:h-10 rounded-lg inline-flex items-center justify-center shrink-0 cursor-pointer"
      >
        <Smartphone className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
      </button>

      {showGuide &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1111]/75 backdrop-blur-[2px] p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pwa-install-title"
            onClick={() => setShowGuide(false)}
          >
            <div
              className="w-full max-w-sm pop-box-lg rounded-2xl bg-[#FDF7F4] text-[#1A1111] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-[#F1D1C8] px-5 py-3.5 border-b-2 border-[#1A1111] flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-[#3E2A2A]">
                    {uiTexts.pwaModalEyebrow}
                  </p>
                  <h2
                    id="pwa-install-title"
                    className="font-extrabold uppercase text-lg leading-tight"
                  >
                    {uiTexts.pwaModalTitle}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setShowGuide(false)}
                  aria-label="Fermer les instructions d’installation"
                  className="pop-btn w-9 h-9 rounded-lg bg-[#FDF7F4] text-[#1A1111] flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>

              <div className="p-5 space-y-4">
                <p className="text-[13.5px] font-medium leading-relaxed text-[#3E2A2A]">
                  {uiTexts.pwaModalDescription}
                </p>

                {isIOS ? (
                  <ol className="space-y-2.5 text-[13px] font-semibold text-[#1A1111]">
                    <li className="pop-box rounded-xl bg-white p-3 flex items-start gap-2.5">
                      <span className="w-6 h-6 rounded-full bg-[#D3A192] border-2 border-[#1A1111] text-[11px] font-extrabold flex items-center justify-center shrink-0">
                        1
                      </span>
                      <span className="flex items-center flex-wrap gap-1">
                        Dans Safari, touchez le bouton{' '}
                        <strong className="inline-flex items-center gap-1 font-extrabold">
                          Partager <Share className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                        </strong>
                        .
                      </span>
                    </li>
                    <li className="pop-box rounded-xl bg-white p-3 flex items-start gap-2.5">
                      <span className="w-6 h-6 rounded-full bg-[#D3A192] border-2 border-[#1A1111] text-[11px] font-extrabold flex items-center justify-center shrink-0">
                        2
                      </span>
                      <span>
                        Choisissez <strong className="font-extrabold">Sur l’écran d’accueil</strong>{' '}
                        puis validez <strong className="font-extrabold">Ajouter</strong>.
                      </span>
                    </li>
                  </ol>
                ) : (
                  <div className="space-y-2.5 text-[13px] font-semibold text-[#1A1111]">
                    <div className="pop-box rounded-xl bg-white p-3 space-y-1">
                      <p className="text-[10.5px] font-extrabold uppercase tracking-[0.08em] text-[#3E2A2A]">
                        Android (Chrome)
                      </p>
                      <p className="leading-snug">
                        Touchez le menu{' '}
                        <MoreVertical
                          className="w-3.5 h-3.5 inline stroke-[2.5] -mt-0.5"
                          aria-hidden="true"
                        />{' '}
                        en haut à droite puis{' '}
                        <strong className="font-extrabold">
                          Installer l’application
                        </strong>{' '}
                        ou <strong className="font-extrabold">Ajouter à l’écran d’accueil</strong>.
                      </p>
                    </div>
                    <div className="pop-box rounded-xl bg-white p-3 space-y-1">
                      <p className="text-[10.5px] font-extrabold uppercase tracking-[0.08em] text-[#3E2A2A]">
                        iPhone / iPad (Safari)
                      </p>
                      <p className="leading-snug">
                        Touchez{' '}
                        <strong className="inline-flex items-center gap-1 font-extrabold">
                          Partager <Share className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                        </strong>{' '}
                        puis <strong className="font-extrabold">Sur l’écran d’accueil</strong>.
                      </p>
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setShowGuide(false)}
                  className="pop-btn w-full min-h-[44px] rounded-lg bg-[#D3A192] text-[#1A1111] text-[12px] font-extrabold uppercase cursor-pointer"
                >
                  {uiTexts.pwaModalCloseButton}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
