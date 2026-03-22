import { create } from 'zustand';
import { nanoid } from 'nanoid';
import { Page, Section, GlobalTokens, PreviewMode, SectionType, SectionProps, Funnel, FunnelStep, FunnelStepType, FUNNEL_STEP_LABELS } from '../types/builder';
import { SECTION_DEFAULTS } from '../lib/sectionDefaults';
import { FUNNEL_STEP_TEMPLATES } from '../lib/funnelTemplates';

interface HistorySnapshot {
  pages: Page[];
  activePageId: string;
  globalTokens: GlobalTokens;
  pageTitle: string;
}

interface BuilderState {
  pages: Page[];
  activePageId: string;
  selectedSectionId: string | null;
  previewMode: PreviewMode;
  pageTitle: string;
  globalTokens: GlobalTokens;
  history: {
    past: HistorySnapshot[];
    future: HistorySnapshot[];
  };
  isSaving: boolean;

  funnels: Funnel[];
  activeFunnelId: string | null;
  appMode: 'builder' | 'funnels';

  addSection: (type: SectionType, index?: number) => void;
  duplicateSection: (id: string) => void;
  updateSection: (id: string, props: Partial<SectionProps>) => void;
  removeSection: (id: string) => void;
  moveSection: (fromIndex: number, toIndex: number) => void;
  selectSection: (id: string | null) => void;
  setPreviewMode: (mode: PreviewMode) => void;
  updateGlobalTokens: (tokens: Partial<GlobalTokens>) => void;
  setPageTitle: (title: string) => void;
  undo: () => void;
  redo: () => void;
  setIsSaving: (saving: boolean) => void;
  loadState: (state: Partial<BuilderState>) => void;
  loadStateWithHistory: (state: Partial<BuilderState>) => void;
  addPage: (name: string) => void;
  deletePage: (id: string) => void;
  renamePage: (id: string, name: string) => void;
  setActivePage: (id: string) => void;

  setAppMode: (mode: 'builder' | 'funnels') => void;
  createFunnel: (name: string) => string;
  deleteFunnel: (id: string) => void;
  renameFunnel: (id: string, name: string) => void;
  setActiveFunnel: (id: string) => void;
  addFunnelStep: (funnelId: string, type: FunnelStepType, afterIndex?: number) => void;
  removeFunnelStep: (funnelId: string, stepId: string) => void;
  reorderFunnelSteps: (funnelId: string, fromIndex: number, toIndex: number) => void;
  openFunnelStep: (funnelId: string, stepId: string) => void;
  updateFunnelStep: (funnelId: string, stepId: string, changes: Partial<Pick<FunnelStep, 'name' | 'conversionRate'>>) => void;
  addFunnelStepPages: (funnelId: string, steps: Array<{ type: FunnelStepType; name: string; sections: Section[] }>, replace?: boolean) => void;
}

const DEFAULT_TOKENS: GlobalTokens = {
  primaryColor: '#4f46e5',
  secondaryColor: '#94a3b8',
  accentColor: '#c084fc',
  headingFont: 'Inter',
  bodyFont: 'Inter',
  borderRadius: '0.5rem',
  buttonStyle: 'filled',
  shadowStyle: 'md'
};

const INITIAL_PAGE_ID = nanoid();

function captureSnapshot(state: BuilderState): HistorySnapshot {
  return {
    pages: JSON.parse(JSON.stringify(state.pages)),
    activePageId: state.activePageId,
    globalTokens: { ...state.globalTokens },
    pageTitle: state.pageTitle,
  };
}

export const useBuilderStore = create<BuilderState>((set, get) => ({
  pages: [{ id: INITIAL_PAGE_ID, name: 'Home Page', sections: [] }],
  activePageId: INITIAL_PAGE_ID,
  selectedSectionId: null,
  previewMode: 'desktop',
  pageTitle: 'My Landing Page',
  globalTokens: DEFAULT_TOKENS,
  history: { past: [], future: [] },
  isSaving: false,

  funnels: [],
  activeFunnelId: null,
  appMode: 'builder',

  addSection: (type, index) => {
    set((state) => {
      const activePage = state.pages.find(p => p.id === state.activePageId);
      if (!activePage) return state;

      const newSection: Section = {
        id: nanoid(),
        type,
        props: JSON.parse(JSON.stringify(SECTION_DEFAULTS[type]))
      };

      const newSections = [...activePage.sections];
      if (index !== undefined) {
        newSections.splice(index, 0, newSection);
      } else {
        newSections.push(newSection);
      }

      const snapshot = captureSnapshot(state);
      return {
        pages: state.pages.map(p =>
          p.id === state.activePageId ? { ...p, sections: newSections } : p
        ),
        selectedSectionId: newSection.id,
        history: {
          past: [...state.history.past, snapshot],
          future: []
        }
      };
    });
  },

  duplicateSection: (id) => {
    set((state) => {
      const activePage = state.pages.find(p => p.id === state.activePageId);
      if (!activePage) return state;

      const idx = activePage.sections.findIndex(s => s.id === id);
      if (idx === -1) return state;

      const original = activePage.sections[idx];
      const clone: Section = {
        id: nanoid(),
        type: original.type,
        props: JSON.parse(JSON.stringify(original.props))
      };

      const newSections = [...activePage.sections];
      newSections.splice(idx + 1, 0, clone);

      const snapshot = captureSnapshot(state);
      return {
        pages: state.pages.map(p =>
          p.id === state.activePageId ? { ...p, sections: newSections } : p
        ),
        selectedSectionId: clone.id,
        history: {
          past: [...state.history.past, snapshot],
          future: []
        }
      };
    });
  },

  updateSection: (id, props) => {
    set((state) => {
      const activePage = state.pages.find(p => p.id === state.activePageId);
      if (!activePage) return state;

      const newSections: Section[] = activePage.sections.map(s =>
        s.id === id
          ? { ...s, props: { ...(s.props as object), ...(props as object) } as SectionProps }
          : s
      );

      const snapshot = captureSnapshot(state);
      return {
        pages: state.pages.map(p =>
          p.id === state.activePageId ? { ...p, sections: newSections } : p
        ),
        history: {
          past: [...state.history.past, snapshot],
          future: []
        }
      };
    });
  },

  removeSection: (id) => {
    set((state) => {
      const activePage = state.pages.find(p => p.id === state.activePageId);
      if (!activePage) return state;

      const newSections = activePage.sections.filter(s => s.id !== id);
      const snapshot = captureSnapshot(state);
      return {
        pages: state.pages.map(p =>
          p.id === state.activePageId ? { ...p, sections: newSections } : p
        ),
        selectedSectionId: state.selectedSectionId === id ? null : state.selectedSectionId,
        history: {
          past: [...state.history.past, snapshot],
          future: []
        }
      };
    });
  },

  moveSection: (fromIndex, toIndex) => {
    set((state) => {
      const activePage = state.pages.find(p => p.id === state.activePageId);
      if (!activePage) return state;

      const newSections = [...activePage.sections];
      const [movedItem] = newSections.splice(fromIndex, 1);
      newSections.splice(toIndex, 0, movedItem);

      const snapshot = captureSnapshot(state);
      return {
        pages: state.pages.map(p =>
          p.id === state.activePageId ? { ...p, sections: newSections } : p
        ),
        history: {
          past: [...state.history.past, snapshot],
          future: []
        }
      };
    });
  },

  selectSection: (id) => set({ selectedSectionId: id }),
  setPreviewMode: (mode) => set({ previewMode: mode }),

  updateGlobalTokens: (tokens) => {
    set((state) => {
      const snapshot = captureSnapshot(state);
      return {
        globalTokens: { ...state.globalTokens, ...tokens },
        history: {
          past: [...state.history.past, snapshot],
          future: []
        }
      };
    });
  },

  setPageTitle: (title) => {
    set((state) => {
      const snapshot = captureSnapshot(state);
      return {
        pageTitle: title,
        history: {
          past: [...state.history.past, snapshot],
          future: []
        }
      };
    });
  },

  addPage: (name) => {
    const newPage: Page = { id: nanoid(), name, sections: [] };
    set((state) => {
      const snapshot = captureSnapshot(state);
      return {
        pages: [...state.pages, newPage],
        activePageId: newPage.id,
        selectedSectionId: null,
        history: {
          past: [...state.history.past, snapshot],
          future: []
        }
      };
    });
  },

  deletePage: (id) => {
    set((state) => {
      if (state.pages.length <= 1) return state;
      const newPages = state.pages.filter(p => p.id !== id);
      const newActiveId = state.activePageId === id ? newPages[0].id : state.activePageId;
      const snapshot = captureSnapshot(state);
      return {
        pages: newPages,
        activePageId: newActiveId,
        selectedSectionId: null,
        history: {
          past: [...state.history.past, snapshot],
          future: []
        }
      };
    });
  },

  renamePage: (id, name) => {
    set((state) => ({
      pages: state.pages.map(p => p.id === id ? { ...p, name } : p)
    }));
  },

  setActivePage: (id) => {
    set({ activePageId: id, selectedSectionId: null });
  },

  undo: () => set((state) => {
    if (state.history.past.length === 0) return state;

    const previous = state.history.past[state.history.past.length - 1];
    const newPast = state.history.past.slice(0, -1);
    const currentSnapshot = captureSnapshot(state);

    return {
      pages: previous.pages,
      activePageId: previous.activePageId,
      globalTokens: previous.globalTokens,
      pageTitle: previous.pageTitle,
      history: {
        past: newPast,
        future: [currentSnapshot, ...state.history.future]
      }
    };
  }),

  redo: () => set((state) => {
    if (state.history.future.length === 0) return state;

    const next = state.history.future[0];
    const newFuture = state.history.future.slice(1);
    const currentSnapshot = captureSnapshot(state);

    return {
      pages: next.pages,
      activePageId: next.activePageId,
      globalTokens: next.globalTokens,
      pageTitle: next.pageTitle,
      history: {
        past: [...state.history.past, currentSnapshot],
        future: newFuture
      }
    };
  }),

  setIsSaving: (saving) => set({ isSaving: saving }),
  loadState: (savedState) => set((state) => ({ ...state, ...savedState })),

  loadStateWithHistory: (savedState) => set((state) => {
    const snapshot = captureSnapshot(state);
    return {
      ...state,
      ...savedState,
      history: {
        past: [...state.history.past, snapshot],
        future: []
      }
    };
  }),

  setAppMode: (mode) => set({ appMode: mode }),

  createFunnel: (name) => {
    const id = nanoid();
    const funnel: Funnel = { id, name, steps: [], createdAt: Date.now() };
    set((state) => ({
      funnels: [...state.funnels, funnel],
      activeFunnelId: id,
    }));
    return id;
  },

  deleteFunnel: (id) => {
    set((state) => {
      const newFunnels = state.funnels.filter(f => f.id !== id);
      return {
        funnels: newFunnels,
        activeFunnelId: state.activeFunnelId === id
          ? (newFunnels[0]?.id ?? null)
          : state.activeFunnelId,
      };
    });
  },

  renameFunnel: (id, name) => {
    set((state) => ({
      funnels: state.funnels.map(f => f.id === id ? { ...f, name } : f),
    }));
  },

  setActiveFunnel: (id) => set({ activeFunnelId: id }),

  addFunnelStep: (funnelId, type, afterIndex) => {
    set((state) => {
      const funnel = state.funnels.find(f => f.id === funnelId);
      if (!funnel) return state;

      const pageId = nanoid();
      const stepId = nanoid();

      const sectionTypes = FUNNEL_STEP_TEMPLATES[type] || [];
      const sections: Section[] = sectionTypes.map(sType => ({
        id: nanoid(),
        type: sType,
        props: JSON.parse(JSON.stringify(SECTION_DEFAULTS[sType])),
      }));

      const newPage: Page = { id: pageId, name: FUNNEL_STEP_LABELS[type], sections };
      const newStep: FunnelStep = {
        id: stepId,
        type,
        name: FUNNEL_STEP_LABELS[type],
        pageId,
        conversionRate: Math.floor(Math.random() * 30) + 20,
      };

      const newSteps = [...funnel.steps];
      if (afterIndex !== undefined) {
        newSteps.splice(afterIndex + 1, 0, newStep);
      } else {
        newSteps.push(newStep);
      }

      return {
        pages: [...state.pages, newPage],
        funnels: state.funnels.map(f =>
          f.id === funnelId ? { ...f, steps: newSteps } : f
        ),
      };
    });
  },

  removeFunnelStep: (funnelId, stepId) => {
    set((state) => {
      const funnel = state.funnels.find(f => f.id === funnelId);
      if (!funnel) return state;

      const step = funnel.steps.find(s => s.id === stepId);
      return {
        funnels: state.funnels.map(f =>
          f.id === funnelId ? { ...f, steps: f.steps.filter(s => s.id !== stepId) } : f
        ),
        pages: step ? state.pages.filter(p => p.id !== step.pageId) : state.pages,
      };
    });
  },

  reorderFunnelSteps: (funnelId, fromIndex, toIndex) => {
    set((state) => {
      const funnel = state.funnels.find(f => f.id === funnelId);
      if (!funnel) return state;

      const newSteps = [...funnel.steps];
      const [moved] = newSteps.splice(fromIndex, 1);
      newSteps.splice(toIndex, 0, moved);

      return {
        funnels: state.funnels.map(f =>
          f.id === funnelId ? { ...f, steps: newSteps } : f
        ),
      };
    });
  },

  openFunnelStep: (funnelId, stepId) => {
    const state = get();
    const funnel = state.funnels.find(f => f.id === funnelId);
    if (!funnel) return;
    const step = funnel.steps.find(s => s.id === stepId);
    if (!step) return;
    set({ activePageId: step.pageId, appMode: 'builder', selectedSectionId: null });
  },

  updateFunnelStep: (funnelId, stepId, changes) => {
    set((state) => {
      const funnel = state.funnels.find(f => f.id === funnelId);
      if (!funnel) return state;
      const step = funnel.steps.find(s => s.id === stepId);
      if (!step) return state;

      const updatedPages = changes.name
        ? state.pages.map(p => p.id === step.pageId ? { ...p, name: changes.name! } : p)
        : state.pages;

      return {
        pages: updatedPages,
        funnels: state.funnels.map(f =>
          f.id === funnelId
            ? { ...f, steps: f.steps.map(s => s.id === stepId ? { ...s, ...changes } : s) }
            : f
        ),
      };
    });
  },

  addFunnelStepPages: (funnelId, stepDefs, replace = false) => {
    set((state) => {
      const funnel = state.funnels.find(f => f.id === funnelId);
      if (!funnel) return state;

      const removedPageIds = replace ? new Set(funnel.steps.map(s => s.pageId)) : new Set<string>();

      const newPages: Page[] = [];
      const newSteps: FunnelStep[] = [];

      for (const def of stepDefs) {
        const pageId = nanoid();
        const stepId = nanoid();
        newPages.push({ id: pageId, name: def.name, sections: def.sections });
        newSteps.push({
          id: stepId,
          type: def.type,
          name: def.name,
          pageId,
          conversionRate: Math.floor(Math.random() * 30) + 20,
        });
      }

      const basePages = replace
        ? state.pages.filter(p => !removedPageIds.has(p.id))
        : state.pages;

      return {
        pages: [...basePages, ...newPages],
        funnels: state.funnels.map(f =>
          f.id === funnelId ? { ...f, steps: replace ? newSteps : [...f.steps, ...newSteps] } : f
        ),
      };
    });
  },
}));
