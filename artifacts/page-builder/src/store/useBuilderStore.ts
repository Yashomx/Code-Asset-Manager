import { create } from 'zustand';
import { nanoid } from 'nanoid';
import { Page, Section, GlobalTokens, PreviewMode, SectionType } from '../types/builder';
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
  
  // Actions
  addSection: (type: SectionType, index?: number) => void;
  updateSection: (id: string, props: Record<string, any>) => void;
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
        props: JSON.parse(JSON.stringify(SECTION_DEFAULTS[type])) // deep copy
      };

      const newSections = [...activePage.sections];
      if (index !== undefined) {
        newSections.splice(index, 0, newSection);
      } else {
        newSections.push(newSection);
      }

      const newPages = state.pages.map(p => 
        p.id === state.activePageId ? { ...p, sections: newSections } : p
      );

      return {
        pages: newPages,
        selectedSectionId: newSection.id,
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

      const newSections = activePage.sections.map(s => 
        s.id === id ? { ...s, props: { ...s.props, ...props } } : s
      );

      return {
        pages: state.pages.map(p => 
          p.id === state.activePageId ? { ...p, sections: newSections } : p
        ),
        // Don't push to history on every keystroke, handle history via debounced save in the component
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
