-- Schéma SQL complet prêt pour Supabase (PostgreSQL + Auth + Storage)
-- À exécuter une seule fois dans : Supabase → SQL Editor → New query → Run

CREATE TABLE IF NOT EXISTS public.users (
  id SERIAL PRIMARY KEY,
  uid TEXT NOT NULL UNIQUE,
  email TEXT NOT NULL,
  display_name TEXT,
  role TEXT NOT NULL DEFAULT 'viewer' CHECK (role IN ('viewer', 'admin')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.site_content (
  id TEXT PRIMARY KEY,
  payload JSONB NOT NULL,
  updated_by TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.site_images (
  id TEXT PRIMARY KEY,
  slot TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  data_base64 TEXT NOT NULL,
  original_name TEXT,
  uploaded_by TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Fonctions sécurisées d'administration (évitent toute récursion RLS et toute fuite d'emails)
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.users
    WHERE users.uid = auth.uid()::text
      AND users.role = 'admin'
  );
$$;

CREATE OR REPLACE FUNCTION public.has_any_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.users
    WHERE users.role = 'admin'
  );
$$;

CREATE OR REPLACE FUNCTION public.claim_initial_admin()
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  caller_uid TEXT := auth.uid()::text;
  caller_email TEXT := COALESCE(auth.jwt() ->> 'email', '');
BEGIN
  IF caller_uid IS NULL OR caller_uid = '' THEN
    RETURN FALSE;
  END IF;

  -- Verrou transactionnel pour empêcher deux réclamations simultanées
  PERFORM pg_advisory_xact_lock(72839104);

  IF EXISTS (SELECT 1 FROM public.users WHERE role = 'admin') THEN
    RETURN EXISTS (
      SELECT 1 FROM public.users WHERE uid = caller_uid AND role = 'admin'
    );
  END IF;

  INSERT INTO public.users (uid, email, display_name, role, created_at, updated_at)
  VALUES (caller_uid, caller_email, NULL, 'admin', NOW(), NOW())
  ON CONFLICT (uid)
  DO UPDATE SET
    email = EXCLUDED.email,
    role = 'admin',
    updated_at = NOW();

  RETURN TRUE;
END;
$$;

REVOKE ALL ON FUNCTION public.is_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated, anon;

REVOKE ALL ON FUNCTION public.has_any_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.has_any_admin() TO authenticated;

REVOKE ALL ON FUNCTION public.claim_initial_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.claim_initial_admin() TO authenticated;

-- Sécurité Supabase Row Level Security (RLS)
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_images ENABLE ROW LEVEL SECURITY;

-- Nettoyage idempotent avant (re)création des règles
DROP POLICY IF EXISTS "Public read site_content" ON public.site_content;
DROP POLICY IF EXISTS "Public read site_images" ON public.site_images;
DROP POLICY IF EXISTS "Admins manage site_content" ON public.site_content;
DROP POLICY IF EXISTS "Admins manage site_images" ON public.site_images;
DROP POLICY IF EXISTS "Users read own row" ON public.users;

-- Lecture publique du contenu publié
CREATE POLICY "Public read site_content"
  ON public.site_content FOR SELECT
  USING (true);

CREATE POLICY "Public read site_images"
  ON public.site_images FOR SELECT
  USING (true);

-- Écriture réservée exclusivement aux administrateurs vérifiés
CREATE POLICY "Admins manage site_content"
  ON public.site_content FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins manage site_images"
  ON public.site_images FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- Chaque utilisateur ne peut lire que sa propre fiche
CREATE POLICY "Users read own row"
  ON public.users FOR SELECT
  TO authenticated
  USING (uid = auth.uid()::text);

-- Bucket Storage public pour les logos et photos téléversés depuis /admin
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'site-images',
  'site-images',
  true,
  2097152,
  ARRAY['image/png', 'image/jpeg', 'image/webp']
)
ON CONFLICT (id) DO UPDATE SET
  public = true,
  file_size_limit = 2097152,
  allowed_mime_types = ARRAY['image/png', 'image/jpeg', 'image/webp'];

DROP POLICY IF EXISTS "Public read site-images objects" ON storage.objects;
DROP POLICY IF EXISTS "Admins upload site-images objects" ON storage.objects;
DROP POLICY IF EXISTS "Admins update site-images objects" ON storage.objects;
DROP POLICY IF EXISTS "Admins delete site-images objects" ON storage.objects;

CREATE POLICY "Public read site-images objects"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'site-images');

CREATE POLICY "Admins upload site-images objects"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'site-images' AND public.is_admin());

CREATE POLICY "Admins update site-images objects"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'site-images' AND public.is_admin())
  WITH CHECK (bucket_id = 'site-images' AND public.is_admin());

CREATE POLICY "Admins delete site-images objects"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'site-images' AND public.is_admin());
