import { nanoid } from 'nanoid';
import type { Section, SectionType } from '../types/builder';
import { SECTION_DEFAULTS } from './sectionDefaults';

export function makeSectionFromDefaults(
  type: SectionType,
  overrides: Record<string, unknown> = {},
  id?: string,
): Section {
  const defaults = JSON.parse(JSON.stringify(SECTION_DEFAULTS[type] ?? {})) as Record<string, unknown>;
  const merged = { ...defaults, ...overrides };
  return {
    id: id ?? nanoid(),
    type,
    props: merged as unknown as Section['props'],
  };
}
