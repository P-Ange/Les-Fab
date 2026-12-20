import { createClient, type Session, type SupabaseClient } from '@supabase/supabase-js';
import {
  createDefaultSiteContent,
  detectImageMimeFromBuffer,
  mergeWithDefaultContent,
  type SiteContent,
  type SiteImagesConfig,
} from '../shared/siteContent';
import { siteContentPayloadSchema } from '../shared/siteContentSchema';

const normalizeSupabaseUrl = (raw: string): string => {
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return '';
    return parsed.origin;
  } catch {
    return '';
  }
};

const env = import.meta.env as Record<string, string | undefined>;
const supabaseUrl = normalizeSupabaseUrl(env['VITE_SUPABASE_URL'] ?? '');
const supabaseKey = (
  env['VITE_SUPABASE_PUBLISHABLE_KEY'] ||
  env['VITE_SUPABASE_ANON_KEY'] ||
  ''
).trim();

const isValidHttpUrl = (raw: string): boolean => {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
};

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseKey, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
      },
    })
  : null;

const CONTENT_ROW_ID = 'published';
const IMAGES_BUCKET = 'site-images';
const MAX_IMAGE_BYTES = 2 * 1024 * 1024;

export interface SupabaseAdminSession {
  user: {
    email: string;
    displayName: string | null;
    role: string;
  };
  canClaimAdmin: boolean;
}

export async function loadPublishedContentFromSupabase(): Promise<{
  content: SiteContent;
  updatedAt: string | null;
}> {
  if (!supabase) {
    return { content: createDefaultSiteContent(), updatedAt: null };
  }

  const { data, error } = await supabase
    .from('site_content')
    .select('payload, updated_at')
    .eq('id', CONTENT_ROW_ID)
    .maybeSingle();

  if (error) {
    throw error;
  }

  if (!data || !data.payload) {
    return { content: createDefaultSiteContent(), updatedAt: null };
  }

  return {
    content: mergeWithDefaultContent(data.payload as Partial<SiteContent>),
    updatedAt: typeof data.updated_at === 'string' ? data.updated_at : null,
  };
}

export async function getSupabaseAdminSession(
  session: Session
): Promise<SupabaseAdminSession> {
  if (!supabase) {
    throw new Error('Supabase n’est pas configuré.');
  }

  const uid = session.user.id;
  const email = session.user.email ?? '';
  const metadata = session.user.user_metadata as Record<string, unknown> | undefined;
  const displayName =
    typeof metadata?.['full_name'] === 'string'
      ? metadata['full_name']
      : typeof metadata?.['name'] === 'string'
        ? metadata['name']
        : null;

  const { data: userRow, error: rowError } = await supabase
    .from('users')
    .select('role, display_name')
    .eq('uid', uid)
    .maybeSingle();

  if (rowError) {
    throw new Error('Impossible de vérifier vos droits d’administration.');
  }

  const role = userRow?.role === 'admin' ? 'admin' : 'viewer';
  let canClaimAdmin = false;

  if (role !== 'admin') {
    const { data: hasAnyAdmin, error: rpcError } = await supabase.rpc('has_any_admin');
    if (!rpcError && hasAnyAdmin === false) {
      canClaimAdmin = true;
    }
  }

  return {
    user: {
      email,
      displayName: typeof userRow?.display_name === 'string' ? userRow.display_name : displayName,
      role,
    },
    canClaimAdmin,
  };
}

export async function claimSupabaseInitialAdmin(): Promise<boolean> {
  if (!supabase) {
    throw new Error('Supabase n’est pas configuré.');
  }
  const { data, error } = await supabase.rpc('claim_initial_admin');
  if (error) {
    throw new Error(error.message || 'Activation administrateur impossible.');
  }
  return Boolean(data);
}

export async function saveContentToSupabase(
  draft: SiteContent,
  updatedByEmail: string
): Promise<{ content: SiteContent; updatedAt: string }> {
  if (!supabase) {
    throw new Error('Supabase n’est pas configuré.');
  }

  const parsed = siteContentPayloadSchema.safeParse(draft);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message;
    throw new Error(
      firstIssue
        ? `Certains champs sont invalides (${firstIssue}).`
        : 'Certains champs sont invalides.'
    );
  }

  const normalized = mergeWithDefaultContent(parsed.data as Partial<SiteContent>);
  const updatedAt = new Date().toISOString();

  const { error } = await supabase.from('site_content').upsert(
    {
      id: CONTENT_ROW_ID,
      payload: normalized,
      updated_by: updatedByEmail,
      updated_at: updatedAt,
    },
    { onConflict: 'id' }
  );

  if (error) {
    throw new Error(
      error.code === '42501'
        ? 'Droits administrateur requis pour publier ces modifications.'
        : 'Impossible d’enregistrer les modifications dans Supabase.'
    );
  }

  return { content: normalized, updatedAt };
}

export async function resetContentInSupabase(
  updatedByEmail: string
): Promise<{ content: SiteContent; updatedAt: string }> {
  return saveContentToSupabase(createDefaultSiteContent(), updatedByEmail);
}

export async function uploadImageToSupabaseStorage(
  slot: keyof SiteImagesConfig,
  file: File
): Promise<string> {
  if (!supabase) {
    throw new Error('Supabase n’est pas configuré.');
  }

  if (file.size === 0 || file.size > MAX_IMAGE_BYTES) {
    throw new Error('L’image doit être comprise entre 1 octet et 2 Mo.');
  }

  const buffer = new Uint8Array(await file.arrayBuffer());
  const detectedMime = detectImageMimeFromBuffer(buffer);
  if (!detectedMime) {
    throw new Error('Format non pris en charge. Utilisez uniquement PNG, JPG ou WebP.');
  }

  const ext =
    detectedMime === 'image/png'
      ? 'png'
      : detectedMime === 'image/jpeg'
        ? 'jpg'
        : 'webp';
  const filePath = `${slot}/${crypto.randomUUID().toLowerCase()}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from(IMAGES_BUCKET)
    .upload(filePath, new Blob([buffer], { type: detectedMime }), {
      contentType: detectedMime,
      upsert: false,
      cacheControl: '31536000',
    });

  if (uploadError) {
    const msg = uploadError.message || '';
    const lower = msg.toLowerCase();
    if (lower.includes('bucket not found') || lower.includes('nosuchbucket')) {
      throw new Error(
        'Le dossier d’images « site-images » n’existe pas encore dans Supabase Storage. Exécutez le script SQL de configuration dans Supabase → SQL Editor.'
      );
    }
    if (lower.includes('policy') || lower.includes('row-level security') || lower.includes('permission')) {
      throw new Error(
        'Droits administrateur requis dans Supabase Storage pour téléverser une image.'
      );
    }
    throw new Error(
      msg
        ? `Échec du téléversement dans Supabase Storage (${msg}).`
        : 'Échec du téléversement dans Supabase Storage.'
    );
  }

  const { data } = supabase.storage.from(IMAGES_BUCKET).getPublicUrl(filePath);
  if (!data?.publicUrl || !isValidHttpUrl(data.publicUrl)) {
    throw new Error('Impossible de récupérer l’adresse publique de l’image.');
  }
  return data.publicUrl;
}

export async function signInWithSupabaseEmail(email: string, password: string) {
  if (!supabase) throw new Error('Supabase n’est pas configuré.');
  const { error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  });
  if (error) {
    throw new Error('E-mail ou mot de passe incorrect.');
  }
}

export async function signInWithSupabaseGoogle() {
  if (!supabase) throw new Error('Supabase n’est pas configuré.');
  const redirectTo = `${window.location.origin}/admin`;
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo },
  });
  if (error) {
    throw new Error(error.message || 'La connexion Google via Supabase a échoué.');
  }
}

export async function signOutSupabase() {
  if (!supabase) return;
  await supabase.auth.signOut();
}
