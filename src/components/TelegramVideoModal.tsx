import { useEffect } from 'react';
import { ExternalLink, Play, X } from 'lucide-react';

import type { SiteUiTexts } from '../shared/siteContent';

interface TelegramVideoModalProps {
  isOpen: boolean;
  youtubeUrl: string;
  uiTexts: SiteUiTexts;
  onClose: () => void;
}

/**
 * Convertit un lien YouTube standard (watch, youtu.be, shorts, embed) en URL d’intégration.
 */
function getYouTubeEmbedUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  try {
    const url = new URL(trimmed);
    const host = url.hostname.replace(/^www\./, '').toLowerCase();
    let videoId = '';

    if (host === 'youtu.be') {
      videoId = url.pathname.replace(/^\/+/, '').split('/')[0];
    } else if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      if (url.pathname === '/watch') {
        videoId = url.searchParams.get('v') ?? '';
      } else if (url.pathname.startsWith('/embed/')) {
        videoId = url.pathname.split('/embed/')[1]?.split('/')[0] ?? '';
      } else if (url.pathname.startsWith('/shorts/')) {
        videoId = url.pathname.split('/shorts/')[1]?.split('/')[0] ?? '';
      }
    }

    if (!/^[A-Za-z0-9_-]{6,20}$/.test(videoId)) {
      return null;
    }

    return `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&autoplay=1`;
  } catch {
    return null;
  }
}

export function TelegramVideoModal({ isOpen, youtubeUrl, uiTexts, onClose }: TelegramVideoModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const embedUrl = getYouTubeEmbedUrl(youtubeUrl);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1111]/80 backdrop-blur-sm p-2.5 sm:p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="telegram-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl pop-box-lg rounded-2xl bg-[#FDF7F4] text-[#1A1111] overflow-hidden max-h-[94dvh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#F1D1C8] px-4 sm:px-6 py-3 sm:py-4 border-b-2 border-[#1A1111] flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10.5px] sm:text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#3E2A2A]">
              {uiTexts.telegramModalEyebrow}
            </p>
            <h2
              id="telegram-modal-title"
              className="font-extrabold uppercase text-lg sm:text-2xl leading-tight"
            >
              {uiTexts.telegramModalTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fenêtre vidéo"
            className="pop-btn w-10 h-10 rounded-lg bg-[#FDF7F4] text-[#1A1111] flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-5 h-5 stroke-[2.5]" />
          </button>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4">
          {embedUrl ? (
            <>
              <div className="pop-image overflow-hidden bg-black aspect-video w-full">
                <iframe
                  src={embedUrl}
                  title="Vidéo tutoriel d’installation Telegram"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
              <div className="flex justify-end">
                <a
                  href={youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pop-btn bg-[#D3A192] text-[#1A1111] px-4 py-2 rounded-lg text-[11.5px] font-extrabold uppercase inline-flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                  {uiTexts.telegramModalYoutubeButton}
                </a>
              </div>
            </>
          ) : (
            <div className="pop-box rounded-xl bg-[#3E2A2A] text-[#FDF7F4] p-6 sm:p-10 text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#D3A192] border-2 border-[#1A1111] shadow-[3px_3px_0_#1A1111] flex items-center justify-center text-[#1A1111]">
                <Play className="w-7 h-7 fill-[#1A1111] ml-0.5" aria-hidden="true" />
              </div>
              <h3 className="font-extrabold uppercase text-xl sm:text-2xl">
                {uiTexts.telegramModalEmptyTitle}
              </h3>
              <p className="max-w-md mx-auto text-[14px] leading-relaxed font-medium text-[#E8C5B8]">
                {uiTexts.telegramModalEmptyText}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
