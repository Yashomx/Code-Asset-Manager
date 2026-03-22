import { create } from 'zustand';
import { nanoid } from 'nanoid';
import { Page, Section, GlobalTokens, PreviewMode, SectionType, SectionProps } from '../types/builder';
import { SECTION_DEFAULTS } from '../lib/sectionDefaults';

interface BuilderState {
  pages: Page[];
  activePageId: string;
  selectedSectionId: string | null;
  previewMode: PreviewMode;
  pageTitle: string;
  globalTokens: GlobalTokens;
  history: {
    past: Section[][];
    future: Section[][];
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

      return {
        pages: state.pages.map(p =>
          p.id === state.activePageId ? { ...p, sections: newSections } : p
        ),
        selectedSectionId: newSection.id,
        history: {
          past: [...state.history.past, activePage.sections],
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

      return {
        pages: state.pages.map(p =>
          p.id === state.activePageId ? { ...p, sections: newSections } : p
        ),
        selectedSectionId: clone.id,
        history: {
          past: [...state.history.past, activePage.sections],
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

      return {
        pages: state.pages.map(p =>
          p.id === state.activePageId ? { ...p, sections: newSections } : p
        ),
        history: {
          past: [...state.history.past, activePage.sections],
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

      return {
        pages: state.pages.map(p =>
          p.id === state.activePageId ? { ...p, sections: newSections } : p
        ),
        selectedSectionId: state.selectedSectionId === id ? null : state.selectedSectionId,
        history: {
          past: [...state.history.past, activePage.sections],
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

      return {
        pages: state.pages.map(p =>
          p.id === state.activePageId ? { ...p, sections: newSections } : p
        ),
        history: {
          past: [...state.history.past, activePage.sections],
          future: []
        }
      };
    });
  },

  selectSection: (id) => set({ selectedSectionId: id }),
  setPreviewMode: (mode) => set({ previewMode: mode }),
  updateGlobalTokens: (tokens) => set((state) => ({ globalTokens: { ...state.globalTokens, ...tokens } })),
  setPageTitle: (title) => set({ pageTitle: title }),

  addPage: (name) => {
    const newPage: Page = { id: nanoid(), name, sections: [] };
    set((state) => ({
      pages: [...state.pages, newPage],
      activePageId: newPage.id,
      selectedSectionId: null,
      history: { past: [], future: [] }
    }));
  },

  deletePage: (id) => {
    set((state) => {
      if (state.pages.length <= 1) return state;
      const newPages = state.pages.filter(p => p.id !== id);
      const newActiveId = state.activePageId === id ? newPages[0].id : state.activePageId;
      return {
        pages: newPages,
        activePageId: newActiveId,
        selectedSectionId: null,
        history: { past: [], future: [] }
      };
    });
  },

  renamePage: (id, name) => {
    set((state) => ({
      pages: state.pages.map(p => p.id === id ? { ...p, name } : p)
    }));
  },

  setActivePage: (id) => {
    set({ activePageId: id, selectedSectionId: null, history: { past: [], future: [] } });
  },

  undo: () => set((state) => {
    if (state.history.past.length === 0) return state;

    const activePage = state.pages.find(p => p.id === state.activePageId);
    if (!activePage) return state;

    const previous = state.history.past[state.history.past.length - 1];
    const newPast = state.history.past.slice(0, -1);

    return {
      pages: state.pages.map(p =>
        p.id === state.activePageId ? { ...p, sections: previous } : p
      ),
      history: {
        past: newPast,
        future: [activePage.sections, ...state.history.future]
      }
    };
  }),

  redo: () => set((state) => {
    if (state.history.future.length === 0) return state;

    const activePage = state.pages.find(p => p.id === state.activePageId);
    if (!activePage) return state;

    const next = state.history.future[0];
    const newFuture = state.history.future.slice(1);

    return {
      pages: state.pages.map(p =>
        p.id === state.activePageId ? { ...p, sections: next } : p
      ),
      history: {
        past: [...state.history.past, activePage.sections],
        future: newFuture
      }
    };
  }),

  setIsSaving: (saving) => set({ isSaving: saving }),
  loadState: (savedState) => set((state) => ({ ...state, ...savedState }))
}));
