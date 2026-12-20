import { useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { Check, Crop, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';
import {
  clampCropOffset,
  computeCoverDimensions,
  computeFrameSize,
  computeOutputDimensions,
  computeSourceCropRect,
  resolveCropAspectRatio,
  type CropAspectPreset,
  type CropOffset,
} from '../../utils/imageCrop';

interface ImageCropModalProps {
  sourceUrl: string;
  fileName: string;
  mimeType: string;
  defaultPreset: CropAspectPreset;
  previewBgClass: string;
  title: string;
  isSubmitting: boolean;
  onCancel: () => void;
  onConfirm: (croppedFile: File) => void;
}

const ASPECT_OPTIONS: { id: CropAspectPreset; label: string }[] = [
  { id: '16:10', label: '16:10' },
  { id: '4:3', label: '4:3' },
  { id: '1:1', label: '1:1' },
  { id: 'original', label: 'Libre' },
];

const PREVIEW_MAX_WIDTH = 440;
const PREVIEW_MAX_HEIGHT = 310;

export function ImageCropModal({
  sourceUrl,
  fileName,
  mimeType,
  defaultPreset,
  previewBgClass,
  title,
  isSubmitting,
  onCancel,
  onConfirm,
}: ImageCropModalProps) {
  const [naturalSize, setNaturalSize] = useState<{ width: number; height: number } | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [preset, setPreset] = useState<CropAspectPreset>(defaultPreset);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState<CropOffset>({ x: 0, y: 0 });
  const [exportError, setExportError] = useState<string | null>(null);
  const [exporting, setExporting] = useState(false);

  const imgRef = useRef<HTMLImageElement | null>(null);
  const dragStateRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  } | null>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !isSubmitting && !exporting) {
        onCancel();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onCancel, isSubmitting, exporting]);

  const aspectRatio = useMemo(() => {
    if (!naturalSize) return 16 / 10;
    return resolveCropAspectRatio(preset, naturalSize.width, naturalSize.height);
  }, [preset, naturalSize]);

  const frameSize = useMemo(
    () => computeFrameSize(aspectRatio, PREVIEW_MAX_WIDTH, PREVIEW_MAX_HEIGHT),
    [aspectRatio]
  );

  const renderedSize = useMemo(() => {
    if (!naturalSize) return { width: frameSize.width, height: frameSize.height };
    return computeCoverDimensions(
      naturalSize.width,
      naturalSize.height,
      frameSize.width,
      frameSize.height,
      zoom
    );
  }, [naturalSize, frameSize.width, frameSize.height, zoom]);

  const clampedOffset = useMemo(
    () => clampCropOffset(offset, renderedSize, frameSize),
    [offset, renderedSize, frameSize]
  );

  const handleSelectPreset = (next: CropAspectPreset) => {
    setPreset(next);
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  };

  const handleZoomChange = (nextZoom: number) => {
    const safeZoom = Math.min(3, Math.max(1, nextZoom));
    setZoom(safeZoom);
    if (naturalSize) {
      const nextRendered = computeCoverDimensions(
        naturalSize.width,
        naturalSize.height,
        frameSize.width,
        frameSize.height,
        safeZoom
      );
      setOffset((prev) => clampCropOffset(prev, nextRendered, frameSize));
    }
  };

  const handleReset = () => {
    setPreset(defaultPreset);
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!naturalSize) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragStateRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: clampedOffset.x,
      originY: clampedOffset.y,
    };
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    setOffset(
      clampCropOffset(
        { x: drag.originX + dx, y: drag.originY + dy },
        renderedSize,
        frameSize
      )
    );
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragStateRef.current?.pointerId === event.pointerId) {
      dragStateRef.current = null;
    }
  };

  const handleConfirmCrop = async () => {
    const img = imgRef.current;
    if (!img || !naturalSize) return;

    setExporting(true);
    setExportError(null);

    try {
      const cropRect = computeSourceCropRect({
        naturalWidth: naturalSize.width,
        naturalHeight: naturalSize.height,
        frameWidth: frameSize.width,
        frameHeight: frameSize.height,
        zoom,
        offsetX: clampedOffset.x,
        offsetY: clampedOffset.y,
      });

      const outputSize = computeOutputDimensions(cropRect.sw, cropRect.sh, 1600);
      const canvas = document.createElement('canvas');
      canvas.width = outputSize.width;
      canvas.height = outputSize.height;

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        throw new Error('Impossible de préparer le recadrage sur ce navigateur.');
      }

      // Preserve transparency for PNG logos; optimize photos as JPEG/WebP to stay light
      const targetMime =
        mimeType === 'image/png'
          ? 'image/png'
          : mimeType === 'image/webp'
            ? 'image/webp'
            : 'image/jpeg';

      ctx.drawImage(
        img,
        cropRect.sx,
        cropRect.sy,
        cropRect.sw,
        cropRect.sh,
        0,
        0,
        outputSize.width,
        outputSize.height
      );

      let blob: Blob | null = await new Promise((resolve) =>
        canvas.toBlob(resolve, targetMime, 0.9)
      );

      // If a large PNG exceeds 2 Mo after cropping, retry as WebP or JPEG
      if (blob && blob.size > 2 * 1024 * 1024) {
        blob = await new Promise((resolve) =>
          canvas.toBlob(resolve, 'image/webp', 0.86)
        );
      }
      if (blob && blob.size > 2 * 1024 * 1024) {
        blob = await new Promise((resolve) =>
          canvas.toBlob(resolve, 'image/jpeg', 0.82)
        );
      }

      if (!blob) {
        throw new Error(
          'Ce lien externe bloque le recadrage direct. Téléversez plutôt l’image depuis votre appareil.'
        );
      }

      if (blob.size > 2 * 1024 * 1024) {
        throw new Error('L’image recadrée dépasse encore 2 Mo. Zoomez ou réduisez le format.');
      }

      const finalMime = blob.type || targetMime;
      const ext =
        finalMime === 'image/png'
          ? 'png'
          : finalMime === 'image/webp'
            ? 'webp'
            : 'jpg';
      const baseName = fileName.replace(/\.[^.]+$/, '') || 'image';
      const croppedFile = new File([blob], `${baseName}.${ext}`, { type: finalMime });

      onConfirm(croppedFile);
    } catch (err) {
      setExportError(
        err instanceof Error
          ? err.message
          : 'Impossible de recadrer cette image (source externe bloquée ou corrompue).'
      );
    } finally {
      setExporting(false);
    }
  };

  const busy = isSubmitting || exporting;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1111]/80 p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="crop-modal-title"
      onClick={() => {
        if (!busy) onCancel();
      }}
    >
      <div
        className="w-full max-w-xl pop-box-lg rounded-2xl bg-[#FDF7F4] text-[#1A1111] overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#F1D1C8] text-[#1A1111] px-4 sm:px-5 py-3 border-b-2 border-[#1A1111] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <Crop className="w-4 h-4 stroke-[2.5] shrink-0" />
            <h2
              id="crop-modal-title"
              className="font-extrabold uppercase text-[12.5px] sm:text-[13.5px] tracking-[0.05em] truncate"
            >
              Recadrer · {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onCancel}
            disabled={busy}
            aria-label="Fermer le recadrage"
            className="pop-btn bg-[#FDF7F4] text-[#1A1111] w-9 h-9 rounded-lg inline-flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-50"
          >
            <X className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-5 space-y-4 overflow-y-auto">
          <p className="text-[12.5px] font-medium text-[#3E2A2A]">
            Faites glisser l’image pour ajuster le cadrage et utilisez le curseur pour zoomer.
          </p>

          {/* Aspect ratio presets */}
          <div className="flex flex-wrap items-center gap-2">
            {ASPECT_OPTIONS.map((opt) => {
              const active = preset === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectPreset(opt.id)}
                  className={`pop-btn px-3 min-h-[36px] rounded-lg text-[11px] font-extrabold uppercase cursor-pointer ${
                    active
                      ? 'bg-[#D3A192] text-[#1A1111]'
                      : 'bg-[#FDF7F4] text-[#1A1111]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={handleReset}
              className="pop-btn ml-auto bg-[#FDF7F4] text-[#1A1111] px-3 min-h-[36px] rounded-lg text-[11px] font-extrabold uppercase inline-flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 stroke-[2.5]" />
              Centrer
            </button>
          </div>

          {/* Interactive crop viewport */}
          <div className="flex justify-center">
            <div
              className={`relative overflow-hidden border-2 border-[#1A1111] rounded-xl select-none touch-none ${previewBgClass} ${
                naturalSize ? 'cursor-grab active:cursor-grabbing' : ''
              }`}
              style={{
                width: `min(100%, ${frameSize.width}px)`,
                aspectRatio: `${frameSize.width} / ${frameSize.height}`,
              }}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
            >
              <img
                ref={imgRef}
                src={sourceUrl}
                alt="Aperçu à recadrer"
                crossOrigin={
                  sourceUrl.startsWith('blob:') || sourceUrl.startsWith('data:')
                    ? undefined
                    : 'anonymous'
                }
                draggable={false}
                onLoad={(e) => {
                  const target = e.currentTarget;
                  if (target.naturalWidth > 0 && target.naturalHeight > 0) {
                    setNaturalSize({
                      width: target.naturalWidth,
                      height: target.naturalHeight,
                    });
                    setLoadError(null);
                  }
                }}
                onError={() => {
                  setLoadError(
                    'Impossible de charger cette image pour le recadrage. Choisissez un fichier depuis votre appareil.'
                  );
                }}
                className="pointer-events-none absolute top-1/2 left-1/2 max-w-none max-h-none"
                style={{
                  width: `${renderedSize.width}px`,
                  height: `${renderedSize.height}px`,
                  transform: `translate(calc(-50% + ${clampedOffset.x}px), calc(-50% + ${clampedOffset.y}px))`,
                }}
              />

              {/* Subtle rule-of-thirds grid overlay */}
              {naturalSize && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3"
                >
                  {Array.from({ length: 9 }).map((_, idx) => (
                    <div key={idx} className="border border-[#FDF7F4]/40" />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Zoom slider */}
          <div className="flex items-center gap-3">
            <ZoomOut className="w-4 h-4 text-[#3E2A2A] shrink-0" />
            <label htmlFor="crop-zoom-range" className="sr-only">
              Niveau de zoom
            </label>
            <input
              id="crop-zoom-range"
              type="range"
              min={1}
              max={3}
              step={0.01}
              value={zoom}
              disabled={!naturalSize}
              onChange={(e) => handleZoomChange(Number(e.target.value))}
              className="w-full accent-[#D3A192] cursor-pointer"
            />
            <ZoomIn className="w-4 h-4 text-[#3E2A2A] shrink-0" />
            <span className="text-[12px] font-extrabold text-[#1A1111] w-11 text-right tabular-nums">
              {zoom.toFixed(1)}×
            </span>
          </div>

          {(loadError || exportError) && (
            <p className="pop-box rounded-lg bg-[#F1D1C8] text-[#7A1D0E] px-3.5 py-2.5 text-[12px] font-bold">
              {loadError || exportError}
            </p>
          )}
        </div>

        {/* Footer actions */}
        <div className="bg-[#F1D1C8]/55 border-t-2 border-[#1A1111] px-4 sm:px-5 py-3 flex flex-wrap justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            disabled={busy}
            className="pop-btn bg-[#FDF7F4] text-[#1A1111] px-4 min-h-[42px] rounded-lg text-[11.5px] font-extrabold uppercase cursor-pointer disabled:opacity-50"
          >
            Annuler
          </button>
          <button
            type="button"
            onClick={() => void handleConfirmCrop()}
            disabled={busy || !naturalSize || Boolean(loadError)}
            className="pop-btn bg-[#D3A192] text-[#1A1111] px-4 min-h-[42px] rounded-lg text-[11.5px] font-extrabold uppercase inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <Check className="w-4 h-4 stroke-[2.5]" />
            {busy ? 'Envoi…' : 'Valider & téléverser'}
          </button>
        </div>
      </div>
    </div>
  );
}
