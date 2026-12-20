import { RotateCcw, Settings } from 'lucide-react';
import { BrandMark } from './BrandMark';

import type { SiteUiTexts } from '../shared/siteContent';

interface FooterProps {
  completedCount: number;
  totalSteps: number;
  footerDescription: string;
  logoLightSrc?: string;
  uiTexts: SiteUiTexts;
  onResetProgress: () => void;
  onOpenQuickAccess: (tab: 'outils' | 'liens') => void;
  onOpenAdmin: () => void;
}

export function Footer({
  completedCount,
  totalSteps,
  footerDescription,
  logoLightSrc,
  uiTexts,
  onResetProgress,
  onOpenQuickAccess,
  onOpenAdmin,
}: FooterProps) {
  return (
    <footer className="bg-[#2B1C1C] text-[#FDF7F4] border-t-2 border-[#1A1111] pt-10 md:pt-14 pb-10 md:pb-14">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col md:flex-row justify-between gap-8 md:gap-10 pb-8 md:pb-10 border-b-2 border-[#E8C5B8]/15">
          <div className="max-w-sm">
            <BrandMark variant="crest" logoLightSrc={logoLightSrc} />
            <p className="mt-4 text-[13px] leading-relaxed font-medium text-[#E8C5B8]/85">
              {footerDescription}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-x-8 sm:gap-x-12 gap-y-6 text-[13px] font-bold">
            <div className="space-y-2.5">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#E8C5B8]">
                {uiTexts.footerNavHeading}
              </p>
              <ul className="space-y-2">
                <li>
                  <a href="#equipes" className="hover:text-[#F1D1C8] transition-colors inline-block py-0.5">
                    {uiTexts.footerNavEquipes}
                  </a>
                </li>
                <li>
                  <a href="#parcours" className="hover:text-[#F1D1C8] transition-colors inline-block py-0.5">
                    {uiTexts.footerNavParcours}
                  </a>
                </li>
                <li>
                  <a href="#formation" className="hover:text-[#F1D1C8] transition-colors inline-block py-0.5">
                    {uiTexts.footerNavFormation}
                  </a>
                </li>
                <li>
                  <a href="#visio" className="hover:text-[#F1D1C8] transition-colors inline-block py-0.5">
                    {uiTexts.footerNavVisio}
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#E8C5B8]">
                {uiTexts.footerQuickHeading}
              </p>
              <ul className="space-y-2">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenQuickAccess('outils')}
                    className="hover:text-[#F1D1C8] transition-colors text-left py-0.5 cursor-pointer"
                  >
                    {uiTexts.footerQuickTools}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenQuickAccess('liens')}
                    className="hover:text-[#F1D1C8] transition-colors text-left py-0.5 cursor-pointer"
                  >
                    {uiTexts.footerQuickLinks}
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] font-bold text-[#E8C5B8]/80">
          <p className="tabular-nums">
            {uiTexts.footerProgressPrefix} {completedCount} / {totalSteps}{' '}
            {uiTexts.footerProgressSuffix}
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenAdmin}
              className="pop-btn bg-[#D3A192] text-[#1A1111] px-4 min-h-[42px] sm:min-h-0 sm:py-2 rounded-lg text-[11px] font-extrabold uppercase inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Settings className="w-3.5 h-3.5 stroke-[2.5]" />
              {uiTexts.footerAdminButton}
            </button>
            <button
              type="button"
              onClick={onResetProgress}
              className="pop-btn bg-[#FDF7F4] text-[#1A1111] px-4 min-h-[42px] sm:min-h-0 sm:py-2 rounded-lg text-[11px] font-extrabold uppercase inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 stroke-[2.5]" />
              {uiTexts.footerResetButton}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
