import { useEffect, useState, type ChangeEvent } from 'react';
import { Crop, RotateCcw, Upload } from 'lucide-react';
import { authFetch } from '../../lib/firebase';
import {
  isSupabaseConfigured,
  uploadImageToSupabaseStorage,
} from '../../lib/supabase';
import {
  DEFAULT_IMAGES,
  isSafeImageSrc,
  type SiteContent,
  type SiteImagesConfig,
} from '../../shared/siteContent';
import type { CropAspectPreset } from '../../utils/imageCrop';
import { ImageCropModal } from './ImageCropModal';

interface AdminImagesTabProps {
  draft: SiteContent;
  onChange: (next: SiteContent) => void;
}

interface PendingCrop {
  slot: keyof SiteImagesConfig;
  title: string;
  sourceUrl: string;
  revokeOnClose: boolean;
  fileName: string;
  mimeType: string;
  defaultPreset: CropAspectPreset;
  previewBgClass: string;
}

const IMAGE_SLOTS: {
  key: keyof SiteImagesConfig;
  label: string;
  hint: string;
  previewBg: string;
  defaultPreset: CropAspectPreset;
}[] = [
  {
    key: 'logoLight',
    label: 'Logo officiel clair (accueil & pied de page)',
    hint: 'PNG transparent recommandé, affiché sur fond chocolat profond.',
    previewBg: 'bg-[#3E2A2A]',
    defaultPreset: 'original',
  },
  {
    key: 'logoInk',
    label: 'Logo officiel encre (barre du haut)',
    hint: 'PNG transparent foncé recommandé, affiché sur la barre rose poudré.',
    previewBg: 'bg-[#F1D1C8]',
    defaultPreset: 'original',
  },
  {
    key: 'ecosystemPhoto',
    label: 'Photo principale Étape 02 (Les 3 cercles)',
    hint: 'Format horizontal 16:10 recommandé (PNG, JPG ou WebP — recadrage intégré).',
    previewBg: 'bg-[#FDF7F4]',
    defaultPreset: '16:10',
  },
];

export function AdminImagesTab({ draft, onChange }: AdminImagesTabProps) {
  const [uploadingSlot, setUploadingSlot] = useState<keyof SiteImagesConfig | null>(null);
  const [errorBySlot, setErrorBySlot] = useState<Record<string, string>>({});
  const [noticeBySlot, setNoticeBySlot] = useState<Record<string, string>>({});
  const [pendingCrop, setPendingCrop] = useState<PendingCrop | null>(null);

  useEffect(() => {
    return () => {
      if (pendingCrop?.revokeOnClose) {
        URL.revokeObjectURL(pendingCrop.sourceUrl);
      }
    };
  }, [pendingCrop]);

  const closeCropModal = () => {
    setPendingCrop((prev) => {
      if (prev?.revokeOnClose) {
        URL.revokeObjectURL(prev.sourceUrl);
      }
      return null;
    });
  };

  const uploadProcessedFile = async (slot: keyof SiteImagesConfig, file: File) => {
    if (file.size > 2 * 1024 * 1024) {
      setErrorBySlot((prev) => ({
        ...prev,
        [slot]: 'Le fichier dépasse la taille maximale autorisée (2 Mo).',
      }));
      closeCropModal();
      return;
    }

    setUploadingSlot(slot);
    setErrorBySlot((prev) => ({ ...prev, [slot]: '' }));
    setNoticeBySlot((prev) => ({ ...prev, [slot]: '' }));

    try {
      let nextUrl: string;
      if (isSupabaseConfigured) {
        nextUrl = await uploadImageToSupabaseStorage(slot, file);
      } else {
        const dataUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result ?? ''));
          reader.onerror = () => reject(new Error('Lecture du fichier impossible.'));
          reader.readAsDataURL(file);
        });

        const response = await authFetch('/api/admin/images', {
          method: 'POST',
          body: JSON.stringify({
            slot,
            fileName: file.name,
            dataBase64: dataUrl,
          }),
        });
        const json = (await response.json()) as { url?: string; error?: string };
        if (!response.ok || !json.url) {
          throw new Error(json.error || 'Échec du téléversement.');
        }
        nextUrl = json.url;
      }

      onChange({
        ...draft,
        images: { ...draft.images, [slot]: nextUrl },
      });
      setNoticeBySlot((prev) => ({
        ...prev,
        [slot]: 'Image recadrée et envoyée ! Pensez à cliquer sur « Enregistrer » en haut pour publier.',
      }));
      closeCropModal();
    } catch (err) {
      setErrorBySlot((prev) => ({
        ...prev,
        [slot]: err instanceof Error ? err.message : 'Erreur lors de l’envoi.',
      }));
      closeCropModal();
    } finally {
      setUploadingSlot(null);
    }
  };

  const handleFileChange = (
    slot: (typeof IMAGE_SLOTS)[number],
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
      setErrorBySlot((prev) => ({
        ...prev,
        [slot.key]: 'Utilisez uniquement un fichier PNG, JPG ou WebP.',
      }));
      return;
    }

    // Allow selecting larger originals before cropping & resizing down to <= 2 Mo
    if (file.size > 12 * 1024 * 1024) {
      setErrorBySlot((prev) => ({
        ...prev,
        [slot.key]: 'L’image d’origine dépasse 12 Mo. Choisissez une photo plus légère.',
      }));
      return;
    }

    setErrorBySlot((prev) => ({ ...prev, [slot.key]: '' }));
    const objectUrl = URL.createObjectURL(file);
    setPendingCrop({
      slot: slot.key,
      title: slot.label,
      sourceUrl: objectUrl,
      revokeOnClose: true,
      fileName: file.name,
      mimeType: file.type,
      defaultPreset: slot.defaultPreset,
      previewBgClass: slot.previewBg,
    });
  };

  const handleOpenRecropExisting = (slot: (typeof IMAGE_SLOTS)[number], url: string) => {
    const inferredMime = url.toLowerCase().includes('.png')
      ? 'image/png'
      : url.toLowerCase().includes('.webp')
        ? 'image/webp'
        : 'image/jpeg';

    setErrorBySlot((prev) => ({ ...prev, [slot.key]: '' }));
    setPendingCrop({
      slot: slot.key,
      title: slot.label,
      sourceUrl: url,
      revokeOnClose: false,
      fileName: `${slot.key}.${inferredMime === 'image/png' ? 'png' : inferredMime === 'image/webp' ? 'webp' : 'jpg'}`,
      mimeType: inferredMime,
      defaultPreset: slot.defaultPreset,
      previewBgClass: slot.previewBg,
    });
  };

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {IMAGE_SLOTS.map((slot) => {
          const currentUrl = draft.images[slot.key];
          const valid = isSafeImageSrc(currentUrl);
          return (
            <section
              key={slot.key}
              className="pop-box-lg rounded-2xl bg-[#FDF7F4] text-[#1A1111] overflow-hidden flex flex-col"
            >
              <div className="bg-[#F1D1C8] text-[#1A1111] px-4 py-3 border-b-2 border-[#1A1111]">
                <h2 className="font-extrabold uppercase text-[12px] tracking-[0.05em]">
                  {slot.label}
                </h2>
              </div>

              <div className="p-4 space-y-3 flex-1 flex flex-col">
                <div
                  className={`pop-image h-44 flex items-center justify-center overflow-hidden p-3 ${slot.previewBg}`}
                >
                  {valid ? (
                    <img
                      src={currentUrl}
                      alt={slot.label}
                      referrerPolicy="no-referrer"
                      className={`max-w-full max-h-full ${
                        slot.key === 'ecosystemPhoto'
                          ? 'w-full h-full object-cover rounded-lg'
                          : 'object-contain'
                      }`}
                    />
                  ) : (
                    <p className="text-[12px] font-bold text-[#7A1D0E] text-center">
                      Aperçu indisponible
                    </p>
                  )}
                </div>

                <p className="text-[12px] font-medium text-[#3E2A2A]">{slot.hint}</p>

                <div className="space-y-1">
                  <label
                    htmlFor={`img-url-${slot.key}`}
                    className="text-[10.5px] font-extrabold uppercase text-[#1A1111]"
                  >
                    URL ou chemin de l’image
                  </label>
                  <input
                    id={`img-url-${slot.key}`}
                    type="text"
                    value={currentUrl}
                    onChange={(e) =>
                      onChange({
                        ...draft,
                        images: { ...draft.images, [slot.key]: e.target.value },
                      })
                    }
                    placeholder="https://..."
                    className="w-full px-3 min-h-[40px] bg-white text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[12.5px] font-semibold outline-none"
                  />
                  {currentUrl.trim() && !valid && (
                    <p className="text-[11px] font-bold text-[#7A1D0E]">
                      Entrez une adresse https:// valide ou un chemin interne sécurisé.
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 mt-auto pt-2">
                  <label className="pop-btn bg-[#D3A192] text-[#1A1111] px-3.5 min-h-[40px] rounded-lg text-[11px] font-extrabold uppercase inline-flex items-center gap-1.5 cursor-pointer">
                    <Upload className="w-3.5 h-3.5 stroke-[2.5]" />
                    {uploadingSlot === slot.key ? 'Envoi…' : 'Téléverser'}
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      disabled={uploadingSlot === slot.key}
                      onChange={(e) => handleFileChange(slot, e)}
                      className="sr-only"
                    />
                  </label>

                  {valid && (
                    <button
                      type="button"
                      disabled={uploadingSlot === slot.key}
                      onClick={() => handleOpenRecropExisting(slot, currentUrl)}
                      className="pop-btn bg-[#FDF7F4] text-[#1A1111] px-3 min-h-[40px] rounded-lg text-[11px] font-extrabold uppercase inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      <Crop className="w-3.5 h-3.5 stroke-[2.5]" />
                      Recadrer
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...draft,
                        images: { ...draft.images, [slot.key]: DEFAULT_IMAGES[slot.key] },
                      })
                    }
                    className="pop-btn bg-[#FDF7F4] text-[#1A1111] px-3 min-h-[40px] rounded-lg text-[11px] font-extrabold uppercase inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5 stroke-[2.5]" />
                    Par défaut
                  </button>
                </div>

                {errorBySlot[slot.key] && (
                  <p className="text-[12px] font-bold text-[#B33920]">
                    {errorBySlot[slot.key]}
                  </p>
                )}
                {noticeBySlot[slot.key] && (
                  <p className="text-[12px] font-bold text-[#2D5E3A]">
                    {noticeBySlot[slot.key]}
                  </p>
                )}
              </div>
            </section>
          );
        })}
      </div>

      {pendingCrop && (
        <ImageCropModal
          sourceUrl={pendingCrop.sourceUrl}
          fileName={pendingCrop.fileName}
          mimeType={pendingCrop.mimeType}
          defaultPreset={pendingCrop.defaultPreset}
          previewBgClass={pendingCrop.previewBgClass}
          title={pendingCrop.title}
          isSubmitting={uploadingSlot === pendingCrop.slot}
          onCancel={closeCropModal}
          onConfirm={(file) => void uploadProcessedFile(pendingCrop.slot, file)}
        />
      )}
    </>
  );
}
