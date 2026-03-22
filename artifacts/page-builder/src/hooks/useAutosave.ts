import { useEffect, useRef } from 'react';
import { useBuilderStore } from '../store/useBuilderStore';
import { toast } from 'sonner';

export function useAutosave() {
  const store = useBuilderStore();
  const debounceTimer = useRef<NodeJS.Timeout>(null);
  const isInitialMount = useRef(true);

  // Load state on mount
  useEffect(() => {
    const saved = localStorage.getItem('page-builder-state');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.pages && parsed.pages.length > 0) {
          toast('Unsaved work found', {
            description: 'Would you like to restore your previous session?',
            action: {
              label: 'Restore',
              onClick: () => store.loadState(parsed)
            },
            cancel: {
              label: 'Discard',
              onClick: () => localStorage.removeItem('page-builder-state')
            }
          });
        }
      } catch (e) {
        console.error('Failed to parse saved state', e);
      }
    }
  }, []);

  // Save state on change
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    if (debounceTimer.current) clearTimeout(debounceTimer.current);

    store.setIsSaving(true);
    
    debounceTimer.current = setTimeout(() => {
      const stateToSave = {
        pages: store.pages,
        globalTokens: store.globalTokens,
        pageTitle: store.pageTitle
      };
      localStorage.setItem('page-builder-state', JSON.stringify(stateToSave));
      
      setTimeout(() => store.setIsSaving(false), 500); // artificial delay to show "Saved" UI
    }, 1500);

    return () => {
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
    };
  }, [store.pages, store.globalTokens, store.pageTitle]);
}
