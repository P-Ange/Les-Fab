import { eq } from 'drizzle-orm';
import {
  createDefaultSiteContent,
  mergeWithDefaultContent,
  type SiteContent,
} from '../shared/siteContent.ts';
import { db } from './index.ts';
import { siteContent, siteImages, users } from './schema.ts';

const CONTENT_ROW_ID = 'main';

export function getAllowedAdminEmails(): string[] {
  const raw = process.env['ADMIN_EMAILS'] ?? '';
  return raw
    .split(',')
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

export async function upsertUserAndResolveRole(
  uid: string,
  email: string,
  displayName?: string
) {
  try {
    const normalizedEmail = email.trim().toLowerCase();
    const allowlist = getAllowedAdminEmails();
    const isAllowlisted = allowlist.length > 0 && allowlist.includes(normalizedEmail);

    const existing = await db
      .select()
      .from(users)
      .where(eq(users.uid, uid))
      .limit(1);

    if (existing.length > 0) {
      const nextRole =
        allowlist.length > 0
          ? isAllowlisted
            ? 'admin'
            : 'viewer'
          : existing[0].role;

      const updated = await db
        .update(users)
        .set({
          email: normalizedEmail,
          displayName: displayName ?? existing[0].displayName,
          role: nextRole,
          updatedAt: new Date(),
        })
        .where(eq(users.uid, uid))
        .returning();
      return updated[0];
    }

    const inserted = await db
      .insert(users)
      .values({
        uid,
        email: normalizedEmail,
        displayName: displayName ?? null,
        role: isAllowlisted ? 'admin' : 'viewer',
      })
      .onConflictDoUpdate({
        target: users.uid,
        set: {
          email: normalizedEmail,
          displayName: displayName ?? null,
          updatedAt: new Date(),
        },
      })
      .returning();

    return inserted[0];
  } catch (error) {
    console.error('Database user upsert failed:', error);
    throw new Error('Impossible de vérifier le compte utilisateur.', { cause: error });
  }
}

export async function countAdmins(): Promise<number> {
  try {
    const admins = await db
      .select({ id: users.id })
      .from(users)
      .where(eq(users.role, 'admin'));
    return admins.length;
  } catch (error) {
    console.error('Database admin count failed:', error);
    throw new Error('Impossible de vérifier les droits administrateur.', { cause: error });
  }
}

/**
 * Atomically grants admin role to the first verified user when ADMIN_EMAILS is unset
 * and no administrator exists yet.
 */
export async function claimInitialAdmin(uid: string): Promise<boolean> {
  try {
    if (getAllowedAdminEmails().length > 0) {
      return false;
    }
    return await db.transaction(async (tx) => {
      const currentAdmins = await tx
        .select({ id: users.id })
        .from(users)
        .where(eq(users.role, 'admin'))
        .limit(1);
      if (currentAdmins.length > 0) {
        return false;
      }
      const promoted = await tx
        .update(users)
        .set({ role: 'admin', updatedAt: new Date() })
        .where(eq(users.uid, uid))
        .returning();
      return promoted.length > 0;
    });
  } catch (error) {
    console.error('Database initial admin claim failed:', error);
    throw new Error('Impossible d’activer le compte administrateur.', { cause: error });
  }
}

export async function getPublishedSiteContent(): Promise<{
  content: SiteContent;
  updatedAt: string | null;
}> {
  try {
    const rows = await db
      .select()
      .from(siteContent)
      .where(eq(siteContent.id, CONTENT_ROW_ID))
      .limit(1);

    if (rows.length === 0) {
      return {
        content: createDefaultSiteContent(),
        updatedAt: null,
      };
    }

    return {
      content: mergeWithDefaultContent(rows[0].payload),
      updatedAt: rows[0].updatedAt ? rows[0].updatedAt.toISOString() : null,
    };
  } catch (error) {
    console.error('Database content fetch failed:', error);
    throw new Error('Impossible de charger le contenu du portail.', { cause: error });
  }
}

export async function savePublishedSiteContent(
  payload: SiteContent,
  updatedByEmail: string
): Promise<{ content: SiteContent; updatedAt: string }> {
  try {
    const normalized = mergeWithDefaultContent(payload);
    const now = new Date();
    const rows = await db
      .insert(siteContent)
      .values({
        id: CONTENT_ROW_ID,
        payload: normalized,
        updatedBy: updatedByEmail,
        updatedAt: now,
      })
      .onConflictDoUpdate({
        target: siteContent.id,
        set: {
          payload: normalized,
          updatedBy: updatedByEmail,
          updatedAt: now,
        },
      })
      .returning();

    return {
      content: mergeWithDefaultContent(rows[0].payload),
      updatedAt: rows[0].updatedAt ? rows[0].updatedAt.toISOString() : now.toISOString(),
    };
  } catch (error) {
    console.error('Database content save failed:', error);
    throw new Error('Impossible d’enregistrer les modifications.', { cause: error });
  }
}

export async function resetPublishedSiteContent(updatedByEmail: string) {
  return savePublishedSiteContent(createDefaultSiteContent(), updatedByEmail);
}

export async function saveUploadedImage(params: {
  id: string;
  slot: string;
  mimeType: string;
  dataBase64: string;
  originalName: string;
  uploadedBy: string;
}) {
  try {
    const rows = await db
      .insert(siteImages)
      .values({
        id: params.id,
        slot: params.slot,
        mimeType: params.mimeType,
        dataBase64: params.dataBase64,
        originalName: params.originalName,
        uploadedBy: params.uploadedBy,
      })
      .returning({
        id: siteImages.id,
        slot: siteImages.slot,
        mimeType: siteImages.mimeType,
        createdAt: siteImages.createdAt,
      });
    return rows[0];
  } catch (error) {
    console.error('Database image save failed:', error);
    throw new Error('Impossible de sauvegarder l’image.', { cause: error });
  }
}

export async function getUploadedImageById(id: string) {
  try {
    const rows = await db
      .select({
        id: siteImages.id,
        mimeType: siteImages.mimeType,
        dataBase64: siteImages.dataBase64,
      })
      .from(siteImages)
      .where(eq(siteImages.id, id))
      .limit(1);
    return rows[0] ?? null;
  } catch (error) {
    console.error('Database image read failed:', error);
    throw new Error('Impossible de charger l’image.', { cause: error });
  }
}
