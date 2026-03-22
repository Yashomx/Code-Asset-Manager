import { useEffect, useRef } from 'react';
import { useBuilderStore } from '../store/useBuilderStore';
import { toast } from 'sonner';

const AUTOSAVE_KEY = 'page-builder-state';
const AUTOSAVE_INTERVAL_MS = 30_000;

export function useAutosave() {
  const store = useBuilderStore();
  const isInitialMount = useRef(true);
  const dirtyRef = useRef(false);

  useEffect(() => {
    const saved = localStorage.getItem(AUTOSAVE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.pages) && parsed.pages.length > 0) {
          toast('Unsaved work found', {
            description: 'Would you like to restore your previous session?',
            action: {
              label: 'Restore',
              onClick: () => {
                const activeId = parsed.activePageId && parsed.pages.find((p: { id: string }) => p.id === parsed.activePageId)
                  ? parsed.activePageId
                  : parsed.pages[0].id;
                store.loadState({ ...parsed, activePageId: activeId });
              }
            },
            cancel: {
              label: 'Discard',
              onClick: () => localStorage.removeItem(AUTOSAVE_KEY)
            }
          });
        }
      } catch (e) {
        console.error('Failed to parse saved state', e);
      }
    }
  }, []);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    dirtyRef.current = true;
    store.setIsSaving(true);
  }, [store.pages, store.globalTokens, store.pageTitle, store.activePageId]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!dirtyRef.current) return;
      persist();
    }, AUTOSAVE_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [store.pages, store.globalTokens, store.pageTitle, store.activePageId]);

  useEffect(() => {
    const handleBeforeUnload = () => {
      if (dirtyRef.current) persist();
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [store.pages, store.globalTokens, store.pageTitle, store.activePageId]);

  function persist() {
    const stateToSave = {
      pages: store.pages,
      activePageId: store.activePageId,
      globalTokens: store.globalTokens,
      pageTitle: store.pageTitle
    };
    localStorage.setItem(AUTOSAVE_KEY, JSON.stringify(stateToSave));
    dirtyRef.current = false;
    store.setIsSaving(false);
  }
}
