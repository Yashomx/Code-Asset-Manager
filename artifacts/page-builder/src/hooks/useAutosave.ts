import { useEffect, useRef, useCallback } from 'react';
import { useBuilderStore } from '../store/useBuilderStore';
import { toast } from 'sonner';

const AUTOSAVE_KEY = 'page-builder-state';
const DEBOUNCE_DELAY_MS = 2_000;
const MAX_INTERVAL_MS = 30_000;

export function useAutosave() {
  const store = useBuilderStore();
  const isInitialMount = useRef(true);
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const maxIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const dirtyRef = useRef(false);

  const persist = useCallback(() => {
    if (!dirtyRef.current) return;
    const stateToSave = {
      pages: store.pages,
      activePageId: store.activePageId,
      globalTokens: store.globalTokens,
      pageTitle: store.pageTitle,
      funnels: store.funnels,
      activeFunnelId: store.activeFunnelId,
      appMode: store.appMode,
    };
    localStorage.setItem(AUTOSAVE_KEY, JSON.stringify(stateToSave));
    dirtyRef.current = false;
    store.setIsSaving(false);
  }, [store.pages, store.activePageId, store.globalTokens, store.pageTitle, store.funnels, store.activeFunnelId, store.appMode]);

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

    maxIntervalRef.current = setInterval(() => {
      persist();
    }, MAX_INTERVAL_MS);

    return () => {
      if (maxIntervalRef.current) clearInterval(maxIntervalRef.current);
    };
  }, []);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    dirtyRef.current = true;
    store.setIsSaving(true);

    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    debounceTimerRef.current = setTimeout(() => {
      persist();
    }, DEBOUNCE_DELAY_MS);

    return () => {
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    };
  }, [store.pages, store.globalTokens, store.pageTitle, store.activePageId, store.funnels, store.activeFunnelId, store.appMode]);

  useEffect(() => {
    const handleBeforeUnload = () => {
      persist();
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [persist]);
}
