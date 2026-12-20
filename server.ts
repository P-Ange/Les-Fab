import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';
import {
  claimInitialAdmin,
  countAdmins,
  getAllowedAdminEmails,
  getPublishedSiteContent,
  getUploadedImageById,
  resetPublishedSiteContent,
  savePublishedSiteContent,
  saveUploadedImage,
} from './src/db/repository.ts';
import { requireAdmin, requireAuth, type AuthRequest } from './src/middleware/auth.ts';
import { detectImageMimeFromBuffer, type SiteContent } from './src/shared/siteContent.ts';
import { imageUploadSchema, siteContentPayloadSchema } from './src/shared/siteContentSchema.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env['PORT'] || 3000);
const MAX_IMAGE_BYTES = 2 * 1024 * 1024;
const ALLOWED_SERVE_MIMES = new Set(['image/png', 'image/jpeg', 'image/webp']);
const SAFE_IMAGE_ID_REGEX = /^[a-z0-9-]{8,64}$/;

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '4mb' }));

  // Public content endpoint (no private user or admin data returned)
  app.get('/api/content', async (_req: Request, res: Response) => {
    try {
      const data = await getPublishedSiteContent();
      res.setHeader('Cache-Control', 'no-store');
      res.json(data);
    } catch (error) {
      console.error('GET /api/content error:', error);
      res.status(500).json({ error: 'Impossible de charger le contenu.' });
    }
  });

  // Public image serving endpoint for admin-uploaded assets stored in PostgreSQL
  app.get('/api/images/:id', async (req: Request, res: Response) => {
    const id = String(req.params['id'] ?? '').trim();
    if (!SAFE_IMAGE_ID_REGEX.test(id)) {
      res.status(400).json({ error: 'Identifiant d’image invalide.' });
      return;
    }

    try {
      const image = await getUploadedImageById(id);
      if (!image || !ALLOWED_SERVE_MIMES.has(image.mimeType)) {
        res.status(404).json({ error: 'Image introuvable.' });
        return;
      }
      const buffer = Buffer.from(image.dataBase64, 'base64');
      res.setHeader('Content-Type', image.mimeType);
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      res.send(buffer);
    } catch (error) {
      console.error('GET /api/images/:id error:', error);
      res.status(500).json({ error: 'Impossible de charger l’image.' });
    }
  });

  // Authenticated session & role check
  app.get('/api/admin/session', requireAuth, async (req: AuthRequest, res: Response) => {
    try {
      const allowlist = getAllowedAdminEmails();
      const adminCount = allowlist.length === 0 ? await countAdmins() : 1;
      const canClaimAdmin =
        allowlist.length === 0 &&
        adminCount === 0 &&
        req.dbUser?.role !== 'admin';

      res.json({
        user: {
          email: req.dbUser?.email ?? '',
          displayName: req.dbUser?.displayName ?? null,
          role: req.dbUser?.role ?? 'viewer',
        },
        canClaimAdmin,
      });
    } catch (error) {
      console.error('GET /api/admin/session error:', error);
      res.status(500).json({ error: 'Impossible de vérifier la session.' });
    }
  });

  // One-time initial admin claim when ADMIN_EMAILS is unset and no admin exists
  app.post('/api/admin/claim', requireAuth, async (req: AuthRequest, res: Response) => {
    try {
      if (!req.dbUser) {
        res.status(401).json({ error: 'Session requise.' });
        return;
      }
      if (req.dbUser.role === 'admin') {
        res.json({ role: 'admin', claimed: true });
        return;
      }
      const claimed = await claimInitialAdmin(req.dbUser.uid);
      if (!claimed) {
        res.status(403).json({
          error: 'Un administrateur est déjà configuré pour ce portail.',
        });
        return;
      }
      res.json({ role: 'admin', claimed: true });
    } catch (error) {
      console.error('POST /api/admin/claim error:', error);
      res.status(500).json({ error: 'Impossible d’activer l’accès administrateur.' });
    }
  });

  // Admin: update site content perpetually in PostgreSQL
  app.put(
    '/api/admin/content',
    requireAuth,
    requireAdmin,
    async (req: AuthRequest, res: Response) => {
      const parsed = siteContentPayloadSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({
          error: 'Certains champs sont invalides.',
          issues: parsed.error.issues.slice(0, 8).map((issue) => ({
            path: issue.path.join('.'),
            message: issue.message,
          })),
        });
        return;
      }

      try {
        const saved = await savePublishedSiteContent(
          parsed.data as SiteContent,
          req.dbUser!.email
        );
        res.json(saved);
      } catch (error) {
        console.error('PUT /api/admin/content error:', error);
        res.status(500).json({ error: 'Impossible d’enregistrer les modifications.' });
      }
    }
  );

  // Admin: reset published content back to default seed
  app.post(
    '/api/admin/reset',
    requireAuth,
    requireAdmin,
    async (req: AuthRequest, res: Response) => {
      try {
        const reset = await resetPublishedSiteContent(req.dbUser!.email);
        res.json(reset);
      } catch (error) {
        console.error('POST /api/admin/reset error:', error);
        res.status(500).json({ error: 'Impossible de réinitialiser le contenu.' });
      }
    }
  );

  // Admin: upload PNG/JPEG/WebP image validated by magic bytes and stored in PostgreSQL
  app.post(
    '/api/admin/images',
    requireAuth,
    requireAdmin,
    async (req: AuthRequest, res: Response) => {
      const parsed = imageUploadSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ error: 'Fichier image invalide.' });
        return;
      }

      const rawBase64 = parsed.data.dataBase64.replace(/^data:image\/[a-zA-Z+]+;base64,/, '');
      let buffer: Buffer;
      try {
        buffer = Buffer.from(rawBase64, 'base64');
      } catch {
        res.status(400).json({ error: 'Encodage de l’image invalide.' });
        return;
      }

      if (buffer.length === 0 || buffer.length > MAX_IMAGE_BYTES) {
        res.status(400).json({
          error: 'L’image doit être comprise entre 1 octet et 2 Mo.',
        });
        return;
      }

      const detectedMime = detectImageMimeFromBuffer(new Uint8Array(buffer));
      if (!detectedMime) {
        res.status(400).json({
          error: 'Format non pris en charge. Utilisez uniquement PNG, JPG ou WebP.',
        });
        return;
      }

      const id = `img-${crypto.randomUUID().toLowerCase()}`;
      const sanitizedName = path.basename(parsed.data.fileName).replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 120);

      try {
        await saveUploadedImage({
          id,
          slot: parsed.data.slot,
          mimeType: detectedMime,
          dataBase64: buffer.toString('base64'),
          originalName: sanitizedName || `${parsed.data.slot}.png`,
          uploadedBy: req.dbUser!.email,
        });

        res.status(201).json({
          id,
          url: `/api/images/${id}`,
          mimeType: detectedMime,
        });
      } catch (error) {
        console.error('POST /api/admin/images error:', error);
        res.status(500).json({ error: 'Impossible de téléverser l’image.' });
      }
    }
  );

  // Unknown API routes return clean JSON 404
  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'Route introuvable.' });
  });

  if (process.env['NODE_ENV'] === 'production') {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build non trouvé.');
      }
    });
  } else {
    const disableHmr = process.env['DISABLE_HMR'] === 'true';
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        ...(disableHmr ? { hmr: false, ws: false } : {}),
      },
      appType: 'spa',
    });

    if (disableHmr) {
      app.get('/@vite/client', async (_req: Request, res: Response, next) => {
        try {
          const transformed = await vite.transformRequest('/@vite/client');
          if (!transformed?.code) {
            next();
            return;
          }
          const patched = transformed.code
            .replace(
              'transport.connect(createHMRHandler(handleMessage));',
              '/* HMR WebSocket disabled */'
            )
            .replace(
              'else throw new SendBeforeConnectError("send was called before connect");',
              'else return;'
            )
            .replace(
              'setupForwardConsoleHandler(transport, forwardConsole);',
              '/* forward console disabled */'
            );
          res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
          res.setHeader('Cache-Control', 'no-cache');
          res.send(patched);
        } catch (err) {
          next(err);
        }
      });
    }

    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Fatal server startup error:', err);
  process.exit(1);
});
