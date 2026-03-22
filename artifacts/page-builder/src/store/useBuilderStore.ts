import { create } from 'zustand';
import { nanoid } from 'nanoid';
import { Page, Section, GlobalTokens, PreviewMode, SectionType, SectionProps } from '../types/builder';
import { SECTION_DEFAULTS } from '../lib/sectionDefaults';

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
  addPage: (name: string) => void;
  deletePage: (id: string) => void;
  renamePage: (id: string, name: string) => void;
  setActivePage: (id: string) => void;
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
  loadState: (savedState) => set((state) => ({ ...state, ...savedState }))
}));
