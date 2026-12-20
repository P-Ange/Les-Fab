-- Schéma SQL prêt pour Supabase (PostgreSQL)
-- À exécuter dans l'éditeur SQL de votre projet Supabase lors de la mise en ligne externe.

CREATE TABLE IF NOT EXISTS public.users (
  id SERIAL PRIMARY KEY,
  uid TEXT NOT NULL UNIQUE,
  email TEXT NOT NULL,
  display_name TEXT,
  role TEXT NOT NULL DEFAULT 'viewer',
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

-- Sécurité Supabase Row Level Security (RLS)
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_images ENABLE ROW LEVEL SECURITY;

-- Lecture publique du contenu et des images publiés
CREATE POLICY "Public read site_content"
  ON public.site_content FOR SELECT
  USING (true);

CREATE POLICY "Public read site_images"
  ON public.site_images FOR SELECT
  USING (true);

-- Écriture réservée aux administrateurs authentifiés
CREATE POLICY "Admins manage site_content"
  ON public.site_content FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE users.uid = auth.uid()::text AND users.role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE users.uid = auth.uid()::text AND users.role = 'admin'
    )
  );

CREATE POLICY "Admins manage site_images"
  ON public.site_images FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE users.uid = auth.uid()::text AND users.role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE users.uid = auth.uid()::text AND users.role = 'admin'
    )
  );

-- Lecture de son propre profil uniquement
CREATE POLICY "Users read own row"
  ON public.users FOR SELECT
  USING (uid = auth.uid()::text);
