import type { SectionType } from '../types/builder';

export interface SavedBlock {
  id: string;
  name: string;
  savedAt: string;
  section: { type: SectionType; props: Record<string, unknown> };
}

const SAVED_BLOCKS_KEY = 'builder_saved_blocks';

export function getSavedBlocks(): SavedBlock[] {
  try {
    const raw = localStorage.getItem(SAVED_BLOCKS_KEY);
    return raw ? (JSON.parse(raw) as SavedBlock[]) : [];
  } catch {
    return [];
  }
}

export function saveBlock(block: SavedBlock): boolean {
  try {
    const current = getSavedBlocks();
    localStorage.setItem(SAVED_BLOCKS_KEY, JSON.stringify([...current, block]));
    window.dispatchEvent(new CustomEvent('savedBlocksChanged'));
    return true;
  } catch {
    return false;
  }
}

export function deleteSavedBlock(id: string): boolean {
  try {
    const current = getSavedBlocks();
    localStorage.setItem(SAVED_BLOCKS_KEY, JSON.stringify(current.filter(b => b.id !== id)));
    window.dispatchEvent(new CustomEvent('savedBlocksChanged'));
    return true;
  } catch {
    return false;
  }
}
