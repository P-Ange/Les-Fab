import { useEffect, useState, type FormEvent } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  ArrowLeft,
  Check,
  Image as ImageIcon,
  Layers,
  Link2,
  ListChecks,
  LogOut,
  RotateCcw,
  Save,
  ShieldCheck,
  Type,
} from 'lucide-react';
import { auth, authFetch, logOut, signInWithGoogle } from '../../lib/firebase';
import {
  claimSupabaseInitialAdmin,
  getSupabaseAdminSession,
  isSupabaseConfigured,
  resetContentInSupabase,
  saveContentToSupabase,
  signInWithSupabaseEmail,
  signInWithSupabaseGoogle,
  signOutSupabase,
  supabase,
} from '../../lib/supabase';
import type { SiteContent } from '../../shared/siteContent';
import { BrandMark } from '../BrandMark';
import { AdminImagesTab } from './AdminImagesTab';
import { AdminLinksTab } from './AdminLinksTab';
import { AdminModulesTab } from './AdminModulesTab';
import { AdminStepsTab } from './AdminStepsTab';
import { AdminTextsTab } from './AdminTextsTab';

type AdminTab = 'liens' | 'textes' | 'etapes' | 'modules' | 'images';

interface AdminPortalProps {
  publishedContent: SiteContent;
  updatedAt: string | null;
  onContentSaved: (content: SiteContent, updatedAt: string | null) => void;
  onExitAdmin: () => void;
}

interface SessionInfo {
  user: {
    email: string;
    displayName: string | null;
    role: string;
  };
  canClaimAdmin: boolean;
}

const TABS: { id: AdminTab; label: string; icon: typeof Link2 }[] = [
  { id: 'liens', label: 'Liens', icon: Link2 },
  { id: 'textes', label: 'Textes', icon: Type },
  { id: 'etapes', label: 'Étapes', icon: Layers },
  { id: 'modules', label: 'Modules', icon: ListChecks },
  { id: 'images', label: 'Images', icon: ImageIcon },
];

export function AdminPortal({
  publishedContent,
  updatedAt,
  onContentSaved,
  onExitAdmin,
}: AdminPortalProps) {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [hasSupabaseSession, setHasSupabaseSession] = useState(false);
  const [authReady, setAuthReady] = useState(false);
  const [session, setSession] = useState<SessionInfo | null>(null);
  const [sessionLoading, setSessionLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [emailSubmitting, setEmailSubmitting] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('liens');
  const [draft, setDraft] = useState<SiteContent>(publishedContent);
  const [isDirty, setIsDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  useEffect(() => {
    if (!isDirty) {
      setDraft(publishedContent);
    }
  }, [publishedContent, isDirty]);

  useEffect(() => {
    if (isSupabaseConfigured && supabase) {
      const client = supabase;
      let active = true;
      const syncSession = async () => {
        const { data } = await client.auth.getSession();
        if (!active) return;
        const sbSession = data.session;
        setHasSupabaseSession(Boolean(sbSession));
        setAuthReady(true);
        if (!sbSession) {
          setSession(null);
          return;
        }
        setSessionLoading(true);
        setAuthError(null);
        try {
          const info = await getSupabaseAdminSession(sbSession);
          if (active) setSession(info);
        } catch (err) {
          if (active) {
            setAuthError(
              err instanceof Error ? err.message : 'Vérification de session impossible.'
            );
          }
        } finally {
          if (active) setSessionLoading(false);
        }
      };
      void syncSession();
      const { data: listener } = supabase.auth.onAuthStateChange((_event, sbSession) => {
        if (!active) return;
        setHasSupabaseSession(Boolean(sbSession));
        setAuthReady(true);
        if (!sbSession) {
          setSession(null);
          return;
        }
        setSessionLoading(true);
        setAuthError(null);
        void getSupabaseAdminSession(sbSession)
          .then((info) => {
            if (active) setSession(info);
          })
          .catch((err: unknown) => {
            if (active) {
              setAuthError(
                err instanceof Error ? err.message : 'Vérification de session impossible.'
              );
            }
          })
          .finally(() => {
            if (active) setSessionLoading(false);
          });
      });
      return () => {
        active = false;
        listener.subscription.unsubscribe();
      };
    }

    const unsub = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      setAuthReady(true);
      if (!user) {
        setSession(null);
      }
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (isSupabaseConfigured || !firebaseUser) return;
    let cancelled = false;
    const loadSession = async () => {
      setSessionLoading(true);
      setAuthError(null);
      try {
        const res = await authFetch('/api/admin/session');
        const json = (await res.json()) as SessionInfo & { error?: string };
        if (!res.ok) {
          throw new Error(json.error || 'Vérification de session impossible.');
        }
        if (!cancelled) {
          setSession(json);
        }
      } catch (err) {
        if (!cancelled) {
          setAuthError(err instanceof Error ? err.message : 'Erreur de session.');
        }
      } finally {
        if (!cancelled) {
          setSessionLoading(false);
        }
      }
    };
    void loadSession();
    return () => {
      cancelled = true;
    };
  }, [firebaseUser]);

  const handleGoogleLogin = async () => {
    setAuthError(null);
    try {
      if (isSupabaseConfigured) {
        await signInWithSupabaseGoogle();
      } else {
        await signInWithGoogle();
      }
    } catch (err) {
      setAuthError(
        err instanceof Error
          ? err.message
          : 'La connexion Google a échoué.'
      );
    }
  };

  const handleEmailLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAuthError(null);
    if (!loginEmail.trim() || !loginPassword) {
      setAuthError('Saisissez votre adresse e-mail et votre mot de passe.');
      return;
    }
    setEmailSubmitting(true);
    try {
      await signInWithSupabaseEmail(loginEmail, loginPassword);
      setLoginPassword('');
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'La connexion a échoué.'
      );
    } finally {
      setEmailSubmitting(false);
    }
  };

  const handleClaimAdmin = async () => {
    setAuthError(null);
    setSessionLoading(true);
    try {
      if (isSupabaseConfigured) {
        const ok = await claimSupabaseInitialAdmin();
        if (!ok) {
          throw new Error('Un administrateur est déjà configuré pour ce portail.');
        }
      } else {
        const res = await authFetch('/api/admin/claim', { method: 'POST' });
        const json = (await res.json()) as { role?: string; error?: string };
        if (!res.ok) {
          throw new Error(json.error || 'Activation impossible.');
        }
      }
      setSession((prev) =>
        prev
          ? { ...prev, canClaimAdmin: false, user: { ...prev.user, role: 'admin' } }
          : prev
      );
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Erreur d’activation.');
    } finally {
      setSessionLoading(false);
    }
  };

  const handleDraftChange = (next: SiteContent) => {
    setDraft(next);
    setIsDirty(true);
    setFeedback(null);
  };

  const handleSave = async () => {
    setSaving(true);
    setFeedback(null);
    try {
      if (isSupabaseConfigured) {
        const saved = await saveContentToSupabase(draft, session?.user.email ?? '');
        onContentSaved(saved.content, saved.updatedAt);
        setDraft(saved.content);
        setIsDirty(false);
        setFeedback({ type: 'ok', text: 'Modifications enregistrées et publiées.' });
        return;
      }
      const res = await authFetch('/api/admin/content', {
        method: 'PUT',
        body: JSON.stringify(draft),
      });
      const json = (await res.json()) as {
        content?: SiteContent;
        updatedAt?: string;
        error?: string;
        issues?: { path: string; message: string }[];
      };
      if (!res.ok || !json.content) {
        const detail = json.issues?.[0]?.message;
        throw new Error(
          detail ? `${json.error} (${detail})` : json.error || 'Enregistrement impossible.'
        );
      }
      onContentSaved(json.content, json.updatedAt ?? null);
      setDraft(json.content);
      setIsDirty(false);
      setFeedback({ type: 'ok', text: 'Modifications enregistrées et publiées.' });
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Erreur lors de l’enregistrement.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleResetDefaults = async () => {
    setShowResetConfirm(false);
    setSaving(true);
    setFeedback(null);
    try {
      if (isSupabaseConfigured) {
        const reset = await resetContentInSupabase(session?.user.email ?? '');
        onContentSaved(reset.content, reset.updatedAt);
        setDraft(reset.content);
        setIsDirty(false);
        setFeedback({ type: 'ok', text: 'Contenu par défaut restauré.' });
        return;
      }
      const res = await authFetch('/api/admin/reset', { method: 'POST' });
      const json = (await res.json()) as {
        content?: SiteContent;
        updatedAt?: string;
        error?: string;
      };
      if (!res.ok || !json.content) {
        throw new Error(json.error || 'Réinitialisation impossible.');
      }
      onContentSaved(json.content, json.updatedAt ?? null);
      setDraft(json.content);
      setIsDirty(false);
      setFeedback({ type: 'ok', text: 'Contenu par défaut restauré.' });
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Erreur lors de la réinitialisation.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    if (isSupabaseConfigured) {
      await signOutSupabase();
      setHasSupabaseSession(false);
    } else {
      await logOut();
    }
    setSession(null);
    setIsDirty(false);
  };

  const hasActiveUser = isSupabaseConfigured ? hasSupabaseSession : Boolean(firebaseUser);

  // Loading state
  if (!authReady || (hasActiveUser && sessionLoading && !session)) {
    return (
      <div className="min-h-screen bg-[#3E2A2A] flex items-center justify-center p-4">
        <div className="pop-box-lg rounded-2xl bg-[#FDF7F4] text-[#1A1111] px-8 py-10 text-center space-y-3">
          <p className="font-extrabold uppercase text-sm tracking-[0.08em]">
            Chargement de l’administration…
          </p>
        </div>
      </div>
    );
  }

  // Signed-out login screen
  if (!hasActiveUser || !session) {
    return (
      <div className="min-h-screen bg-[#3E2A2A] p-3 sm:p-6 flex items-center justify-center">
        <div className="w-full max-w-md pop-box-lg rounded-2xl bg-[#FDF7F4] text-[#1A1111] overflow-hidden">
          <div className="bg-[#F1D1C8] text-[#1A1111] px-5 py-4 border-b-2 border-[#1A1111] flex items-center justify-between gap-3">
            <div>
              <p className="text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-[#3E2A2A]">
                Espace réservé
              </p>
              <h1 className="font-extrabold uppercase text-xl text-[#1A1111]">Administration</h1>
            </div>
            <BrandMark variant="header" logoInkSrc={publishedContent.images.logoInk} />
          </div>

          <div className="p-6 space-y-5 bg-[#FDF7F4] text-[#1A1111]">
            <p className="text-[14px] leading-relaxed font-medium text-[#3E2A2A]">
              Connectez-vous pour modifier durablement vos liens, textes, modules de
              formation et images du portail.
            </p>

            {authError && (
              <p className="pop-box rounded-lg bg-[#F1D1C8] text-[#7A1D0E] px-3.5 py-2.5 text-[12.5px] font-bold">
                {authError}
              </p>
            )}

            {isSupabaseConfigured && (
              <form onSubmit={(e) => void handleEmailLogin(e)} className="space-y-3">
                <div className="space-y-1">
                  <label
                    htmlFor="admin-email"
                    className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-[#1A1111]"
                  >
                    Adresse e-mail
                  </label>
                  <input
                    id="admin-email"
                    type="email"
                    autoComplete="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="vous@exemple.com"
                    className="w-full px-3.5 min-h-[44px] bg-white text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13.5px] font-semibold outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label
                    htmlFor="admin-password"
                    className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-[#1A1111]"
                  >
                    Mot de passe
                  </label>
                  <input
                    id="admin-password"
                    type="password"
                    autoComplete="current-password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3.5 min-h-[44px] bg-white text-[#1A1111] placeholder:text-[#7A635E] border-2 border-[#1A1111] rounded-lg text-[13.5px] font-semibold outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={emailSubmitting}
                  className="pop-btn w-full min-h-[46px] rounded-lg bg-[#D3A192] text-[#1A1111] px-5 text-[12.5px] font-extrabold uppercase inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  <ShieldCheck className="w-4 h-4 stroke-[2.5]" />
                  {emailSubmitting ? 'Connexion…' : 'Se connecter'}
                </button>
              </form>
            )}

            <button
              type="button"
              onClick={() => void handleGoogleLogin()}
              className={`pop-btn w-full min-h-[46px] rounded-lg px-5 text-[12.5px] font-extrabold uppercase inline-flex items-center justify-center gap-2 cursor-pointer ${
                isSupabaseConfigured
                  ? 'bg-[#FDF7F4] text-[#1A1111]'
                  : 'bg-[#D3A192] text-[#1A1111]'
              }`}
            >
              <ShieldCheck className="w-4 h-4 stroke-[2.5]" />
              {isSupabaseConfigured
                ? 'Continuer avec Google'
                : 'Se connecter avec Google'}
            </button>

            <button
              type="button"
              onClick={onExitAdmin}
              className="pop-btn w-full min-h-[44px] rounded-lg bg-[#FDF7F4] text-[#1A1111] px-5 text-[12px] font-extrabold uppercase inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
              Retour au portail
            </button>
          </div>
        </div>
      </div>
    );
  }

  // First-run claim OR non-admin gate
  if (session.user.role !== 'admin') {
    return (
      <div className="min-h-screen bg-[#3E2A2A] p-3 sm:p-6 flex items-center justify-center">
        <div className="w-full max-w-md pop-box-lg rounded-2xl bg-[#FDF7F4] text-[#1A1111] overflow-hidden">
          <div className="bg-[#F1D1C8] px-5 py-4 border-b-2 border-[#1A1111]">
            <h1 className="font-extrabold uppercase text-xl">
              {session.canClaimAdmin ? 'Première configuration' : 'Accès restreint'}
            </h1>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-[13.5px] font-semibold text-[#3E2A2A]">
              Connecté en tant que <strong>{session.user.email}</strong>.
            </p>
            {session.canClaimAdmin ? (
              <>
                <p className="text-[13.5px] leading-relaxed font-medium text-[#3E2A2A]">
                  Aucun administrateur n’est encore défini. Activez ce compte comme
                  administrateur principal du portail Les F.A.B.
                </p>
                <button
                  type="button"
                  onClick={() => void handleClaimAdmin()}
                  disabled={sessionLoading}
                  className="pop-btn w-full min-h-[46px] rounded-lg bg-[#D3A192] text-[#1A1111] text-[12.5px] font-extrabold uppercase cursor-pointer"
                >
                  Activer mon accès administrateur
                </button>
              </>
            ) : (
              <p className="text-[13.5px] leading-relaxed font-medium text-[#3E2A2A]">
                Ce compte ne dispose pas des droits d’administration. Contactez le
                responsable du portail ou connectez-vous avec le compte autorisé.
              </p>
            )}
            {authError && (
              <p className="text-[12.5px] font-bold text-[#7A1D0E]">{authError}</p>
            )}
            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <button
                type="button"
                onClick={onExitAdmin}
                className="pop-btn min-h-[42px] rounded-lg bg-[#FDF7F4] text-[#1A1111] text-[11.5px] font-extrabold uppercase cursor-pointer"
              >
                Voir le site
              </button>
              <button
                type="button"
                onClick={() => void handleLogout()}
                className="pop-btn min-h-[42px] rounded-lg bg-[#3E2A2A] text-[#FDF7F4] text-[11.5px] font-extrabold uppercase cursor-pointer"
              >
                Déconnexion
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#3E2A2A] p-1.5 sm:p-4">
      <div className="max-w-[1320px] mx-auto border-2 border-[#1A1111] bg-[#3E2A2A] min-h-[calc(100vh-2rem)] flex flex-col">
        {/* Sticky Admin Header */}
        <header className="sticky top-0 z-40 bg-[#F1D1C8] text-[#1A1111] border-b-2 border-[#1A1111] px-3 sm:px-6 py-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <BrandMark variant="header" logoInkSrc={draft.images.logoInk} />
              <div className="min-w-0">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.08em] text-[#3E2A2A]">
                  Administration · {session.user.email}
                </p>
                <h1 className="font-extrabold uppercase text-[15px] sm:text-[18px] leading-tight truncate">
                  {draft.branding.brandName}
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onExitAdmin}
                className="pop-btn bg-[#FDF7F4] text-[#1A1111] px-3 min-h-[40px] rounded-lg text-[11px] font-extrabold uppercase inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 stroke-[2.5]" />
                Voir le site
              </button>

              <button
                type="button"
                onClick={() => void handleSave()}
                disabled={saving}
                className={`pop-btn px-4 min-h-[40px] rounded-lg text-[11px] font-extrabold uppercase inline-flex items-center gap-1.5 cursor-pointer ${
                  isDirty ? 'bg-[#D3A192] text-[#1A1111]' : 'bg-[#FDF7F4] text-[#1A1111]'
                }`}
              >
                <Save className="w-3.5 h-3.5 stroke-[2.5]" />
                {saving ? 'Enregistrement…' : isDirty ? 'Enregistrer *' : 'Enregistré'}
              </button>

              <button
                type="button"
                onClick={() => setShowResetConfirm(true)}
                className="pop-btn bg-[#FDF7F4] text-[#1A1111] px-3 min-h-[40px] rounded-lg text-[11px] font-extrabold uppercase inline-flex items-center gap-1.5 cursor-pointer"
                aria-label="Restaurer le contenu par défaut"
              >
                <RotateCcw className="w-3.5 h-3.5 stroke-[2.5]" />
                <span className="hidden sm:inline">Défaut</span>
              </button>

              <button
                type="button"
                onClick={() => void handleLogout()}
                className="pop-btn bg-[#3E2A2A] text-[#FDF7F4] px-3 min-h-[40px] rounded-lg text-[11px] font-extrabold uppercase inline-flex items-center gap-1.5 cursor-pointer"
                aria-label="Se déconnecter"
              >
                <LogOut className="w-3.5 h-3.5 stroke-[2.5]" />
                <span className="hidden sm:inline">Quitter</span>
              </button>
            </div>
          </div>
        </header>

        {/* Body */}
        <main className="flex-1 p-3.5 sm:p-6 md:p-8 space-y-5">
          {/* Status feedback banner */}
          {feedback && (
            <div
              role="status"
              className={`pop-box rounded-xl px-4 py-3 text-[13px] font-extrabold flex items-center gap-2 ${
                feedback.type === 'ok'
                  ? 'bg-[#FDF7F4] text-[#1A1111]'
                  : 'bg-[#F1D1C8] text-[#7A1D0E]'
              }`}
            >
              {feedback.type === 'ok' && <Check className="w-4 h-4 stroke-[3] text-[#2D5E3A]" />}
              <span>{feedback.text}</span>
            </div>
          )}

          {/* Section Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav
              aria-label="Sections d’administration"
              className="flex flex-wrap gap-2"
            >
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    aria-current={active ? 'page' : undefined}
                    className={`pop-btn px-4 min-h-[42px] rounded-lg text-[12px] font-extrabold uppercase inline-flex items-center gap-1.5 cursor-pointer ${
                      active
                        ? 'bg-[#D3A192] text-[#1A1111]'
                        : 'bg-[#FDF7F4] text-[#1A1111]'
                    }`}
                  >
                    <Icon className="w-4 h-4 stroke-[2.5]" />
                    {tab.label}
                  </button>
                );
              })}
            </nav>

            {updatedAt && (
              <p className="text-[11.5px] font-bold text-[#E8C5B8]">
                Dernière publication : {new Date(updatedAt).toLocaleString('fr-FR')}
              </p>
            )}
          </div>

          {/* Active editor tab */}
          {activeTab === 'liens' && (
            <AdminLinksTab draft={draft} onChange={handleDraftChange} />
          )}
          {activeTab === 'textes' && (
            <AdminTextsTab draft={draft} onChange={handleDraftChange} />
          )}
          {activeTab === 'etapes' && (
            <AdminStepsTab draft={draft} onChange={handleDraftChange} />
          )}
          {activeTab === 'modules' && (
            <AdminModulesTab draft={draft} onChange={handleDraftChange} />
          )}
          {activeTab === 'images' && (
            <AdminImagesTab draft={draft} onChange={handleDraftChange} />
          )}
        </main>
      </div>

      {/* Custom confirmation modal (no window.confirm) */}
      {showResetConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1111]/75 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-modal-title"
          onClick={() => setShowResetConfirm(false)}
        >
          <div
            className="w-full max-w-md pop-box-lg rounded-2xl bg-[#FDF7F4] text-[#1A1111] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#F1D1C8] px-5 py-3.5 border-b-2 border-[#1A1111]">
              <h2 id="reset-modal-title" className="font-extrabold uppercase text-base">
                Restaurer les valeurs par défaut ?
              </h2>
            </div>
            <div className="p-5 space-y-4">
              <p className="text-[13.5px] font-medium text-[#3E2A2A] leading-relaxed">
                Cette action remplacera l’ensemble des liens, textes, modules et images
                publiés par le contenu d’origine du portail.
              </p>
              <div className="flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowResetConfirm(false)}
                  className="pop-btn px-4 min-h-[40px] rounded-lg bg-[#FDF7F4] text-[#1A1111] text-[11.5px] font-extrabold uppercase cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="button"
                  onClick={() => void handleResetDefaults()}
                  className="pop-btn px-4 min-h-[40px] rounded-lg bg-[#D3A192] text-[#1A1111] text-[11.5px] font-extrabold uppercase cursor-pointer"
                >
                  Restaurer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
