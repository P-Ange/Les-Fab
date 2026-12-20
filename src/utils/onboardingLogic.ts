export interface OnboardingState {
  completedSteps: number[];
  completedModules: string[];
  completedPrintItems: string[];
  customLinks: Record<string, string>;
  visioNotes: string;
  newcomerName: string;
  sponsorName: string;
}

export const STORAGE_KEY = 'les-fabs-onboarding-state-v1';

export const DEFAULT_ONBOARDING_STATE: OnboardingState = {
  completedSteps: [],
  completedModules: [],
  completedPrintItems: [],
  customLinks: {},
  visioNotes: '',
  newcomerName: '',
  sponsorName: '',
};

export function toggleNumberInList(list: number[], value: number): number[] {
  return list.includes(value)
    ? list.filter((item) => item !== value)
    : [...list, value].sort((a, b) => a - b);
}

export function toggleStringInList(list: string[], value: string): string[] {
  return list.includes(value)
    ? list.filter((item) => item !== value)
    : [...list, value];
}

export function calculateProgress(
  completedSteps: number[],
  totalSteps: number
): { completed: number; total: number; percent: number } {
  const safeTotal = Math.max(1, totalSteps);
  const uniqueValid = new Set(
    completedSteps.filter((id) => Number.isInteger(id) && id >= 1 && id <= safeTotal)
  );
  const completed = uniqueValid.size;
  const percent = Math.round((completed / safeTotal) * 100);
  return { completed, total: safeTotal, percent };
}

export function filterStepsByPhaseAndStatus<
  T extends { id: number; phase: string }
>(
  steps: T[],
  completedSteps: number[],
  phaseFilter: 'all' | string,
  statusFilter: 'all' | 'todo' | 'done'
): T[] {
  const doneSet = new Set(completedSteps);
  return steps.filter((step) => {
    const matchesPhase = phaseFilter === 'all' || step.phase === phaseFilter;
    const isDone = doneSet.has(step.id);
    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'done' && isDone) ||
      (statusFilter === 'todo' && !isDone);
    return matchesPhase && matchesStatus;
  });
}

export function filterQuickAccessItems<
  T extends {
    category: 'outils' | 'liens';
    title: string;
    subtitle: string;
    description: string;
    tag: string;
    subLinks?: { label: string; url: string }[];
  }
>(
  items: T[],
  category: 'outils' | 'liens',
  query: string
): T[] {
  const normalizedQuery = query.trim().toLowerCase();
  return items.filter((item) => {
    if (item.category !== category) return false;
    if (!normalizedQuery) return true;
    const subLabels = item.subLinks?.map((sub) => sub.label).join(' ') ?? '';
    const haystack = `${item.title} ${item.subtitle} ${item.description} ${item.tag} ${subLabels}`.toLowerCase();
    return haystack.includes(normalizedQuery);
  });
}

export function buildPersonalizedMessage(
  template: string,
  newcomerName: string,
  sponsorName: string,
  emailPlaceholder?: string
): string {
  const cleanName = newcomerName.trim();
  const cleanSponsor = sponsorName.trim();
  let result = template;

  if (cleanSponsor) {
    result = result.replace('[Nom du parrain]', cleanSponsor);
  }
  if (emailPlaceholder && emailPlaceholder.trim()) {
    result = result.replace('[votre.email@gmail.com]', emailPlaceholder.trim());
  }
  if (cleanName && !result.includes(cleanName)) {
    result = `${result.replace(/\s*Merci\s*!?\s*$/i, '')}\n— ${cleanName}`;
  }
  return result;
}

export function isSafeHttpUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function loadOnboardingState(): OnboardingState {
  if (typeof window === 'undefined') return { ...DEFAULT_ONBOARDING_STATE };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_ONBOARDING_STATE };
    const parsed = JSON.parse(raw) as Partial<OnboardingState>;
    return {
      completedSteps: Array.isArray(parsed.completedSteps) ? parsed.completedSteps : [],
      completedModules: Array.isArray(parsed.completedModules) ? parsed.completedModules : [],
      completedPrintItems: Array.isArray(parsed.completedPrintItems)
        ? parsed.completedPrintItems
        : [],
      customLinks:
        parsed.customLinks && typeof parsed.customLinks === 'object' ? parsed.customLinks : {},
      visioNotes: typeof parsed.visioNotes === 'string' ? parsed.visioNotes : '',
      newcomerName: typeof parsed.newcomerName === 'string' ? parsed.newcomerName : '',
      sponsorName: typeof parsed.sponsorName === 'string' ? parsed.sponsorName : '',
    };
  } catch {
    return { ...DEFAULT_ONBOARDING_STATE };
  }
}

export function saveOnboardingState(state: OnboardingState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota or storage restriction errors cleanly
  }
}
