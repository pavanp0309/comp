import type { FormFieldSchema, FormSectionSchema } from '../types';

/** Sentinel ID for fields that have no explicit section. Used by FormRenderer to detect the single-grid path. */
export const DEFAULT_SECTION_ID = '__default__';

export interface ResolvedFormSection {
  id: string;
  title?: string;
  description?: string;
  fields: FormFieldSchema[];
  config?: FormSectionSchema;
}

export interface ResolvedSectionsResult {
  hiddenFields: FormFieldSchema[];
  sections: ResolvedFormSection[];
}

export function resolveSections(
  fields: FormFieldSchema[],
  configuredSections: FormSectionSchema[] | undefined
): ResolvedSectionsResult {
  const sectionList = configuredSections ?? [];
  const sectionMap = new Map<string, ResolvedFormSection>();

  for (const section of sectionList) {
    sectionMap.set(section.id, {
      id: section.id,
      title: section.title,
      description: section.description,
      fields: [],
      config: section,
    });
  }

  const ungrouped: FormFieldSchema[] = [];
  const hidden: FormFieldSchema[] = [];

  for (const field of fields) {
    if (field.type === 'hidden') {
      hidden.push(field);
      continue;
    }

    if (!field.section) {
      ungrouped.push(field);
      continue;
    }

    const target = sectionMap.get(field.section);
    if (!target) {
      ungrouped.push(field);
      continue;
    }

    target.fields.push(field);
  }

  const resolvedSections: ResolvedFormSection[] = [];
  for (const section of sectionList) {
    const resolved = sectionMap.get(section.id);
    if (!resolved || resolved.fields.length === 0) {
      continue;
    }
    resolvedSections.push(resolved);
  }

  if (ungrouped.length > 0 || resolvedSections.length === 0) {
    resolvedSections.unshift({ id: DEFAULT_SECTION_ID, fields: ungrouped });
  }

  return {
    hiddenFields: hidden,
    sections: resolvedSections,
  };
}
