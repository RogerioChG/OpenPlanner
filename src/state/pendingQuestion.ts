import { useAppStore } from '@/state/appStore';
import type { ActualStartQuestionItem, ActualStartQuestionRequest } from './slices/types';
import type { TightAnchor } from '@/engine/dependentProjects';
import { setDependentAnchorAsker } from '@/state/dependentAnchorQuestion';
import {
  setSiteOpenAsker, setSiteSaveAsker, type SiteOpenChoice, type SiteOpenRequest, type SiteSaveChoice, type SiteSaveRequest,
} from '@/services/fileAccess/siteDialogs';

export type ActualStartAnswers = Record<string, string>;

type Resolver = (answer: unknown) => void;

interface QuestionKindBinding {
  show: (payload: unknown) => void;
  hide: () => void;
  cancel: unknown;
  clearOnReplace?: boolean;
}

const bindings = new Map<string, QuestionKindBinding>();
const resolvers = new Map<string, Resolver>();

function defineQuestionKind<P>(kind: string, binding: { show: (payload: P) => void; hide: () => void; cancel: unknown; clearOnReplace?: boolean }): void {
  bindings.set(kind, binding as QuestionKindBinding);
}

function askQuestion<A>(kind: string, payload: unknown): Promise<A> {
  return new Promise<A>((resolve) => {
    const binding = bindings.get(kind);
    if (!binding) {
      resolve(undefined as A);
      return;
    }
    const previous = resolvers.get(kind);
    if (previous) {
      resolvers.delete(kind);
      if (binding.clearOnReplace) binding.hide();
      previous(binding.cancel);
    }
    resolvers.set(kind, (answer) => resolve(answer as A));
    binding.show(payload);
  });
}

function answerQuestion(kind: string, answer: unknown): void {
  const resolve = resolvers.get(kind);
  if (!resolve) return;
  resolvers.delete(kind);
  bindings.get(kind)?.hide();
  resolve(answer);
}

defineQuestionKind<ActualStartQuestionRequest>('actualStart', {
  show: (payload) => useAppStore.getState().setUI({ pendingActualStartQuestion: payload }),
  hide: () => useAppStore.getState().setUI({ pendingActualStartQuestion: null }),
  cancel: null,
  clearOnReplace: true,
});

defineQuestionKind<SiteOpenRequest>('siteOpen', {
  show: (payload) => useAppStore.getState().setUI({ pendingSiteOpen: payload }),
  hide: () => useAppStore.getState().setUI({ pendingSiteOpen: null }),
  cancel: null,
});

defineQuestionKind<SiteSaveRequest>('siteSave', {
  show: (payload) => useAppStore.getState().setUI({ pendingSiteSave: payload }),
  hide: () => useAppStore.getState().setUI({ pendingSiteSave: null }),
  cancel: null,
});

defineQuestionKind<TightAnchor[]>('dependentAnchor', {
  show: (payload) => useAppStore.getState().setUI({ pendingDependentAnchorWarning: payload }),
  hide: () => useAppStore.getState().setUI({ pendingDependentAnchorWarning: null }),
  cancel: false,
});

export function askActualStart(items: readonly ActualStartQuestionItem[]): Promise<ActualStartAnswers | null> {
  return askQuestion('actualStart', { items: [...items] });
}

export function answerActualStartQuestion(answers: ActualStartAnswers | null): void {
  answerQuestion('actualStart', answers);
}

export function answerSiteOpen(choice: SiteOpenChoice): void {
  answerQuestion('siteOpen', choice);
}

export function answerSiteSave(choice: SiteSaveChoice): void {
  answerQuestion('siteSave', choice);
}

export function answerDependentAnchorWarning(saveAnyway: boolean): void {
  answerQuestion('dependentAnchor', saveAnyway);
}

export function installSiteDialogAskers(): void {
  setSiteOpenAsker((request) => askQuestion<SiteOpenChoice>('siteOpen', request));
  setSiteSaveAsker((request) => askQuestion<SiteSaveChoice>('siteSave', request));
}

export function installDependentAnchorAsker(): void {
  setDependentAnchorAsker((anchors) => askQuestion<boolean>('dependentAnchor', anchors));
}
