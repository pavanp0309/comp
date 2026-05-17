import type { ReactNode } from 'react';
import type { FormFieldType } from '@/modules/form/model/types';
import { checkboxRenderer } from './checkboxRenderer';
import { dualListRenderer } from './dualListRenderer';
import { multiSelectRenderer } from './multiSelectRenderer';
import { numberRenderer } from './numberRenderer';
import { radioRenderer } from './radioRenderer';
import { selectRenderer } from './selectRenderer';
import { switchRenderer } from './switchRenderer';
import { textRenderer } from './textRenderer';
import type { FieldRendererProps } from './types';

type FieldRenderer = (props: FieldRendererProps) => ReactNode;

export const rendererRegistry: Partial<Record<FormFieldType, FieldRenderer>> = {
  number: numberRenderer,
  select: selectRenderer,
  multiselect: multiSelectRenderer,
  duallist: dualListRenderer,
  radio: radioRenderer,
  checkbox: checkboxRenderer,
  switch: switchRenderer,
  text: textRenderer,
  textarea: textRenderer,
  search: textRenderer,
};

export function getRenderer(type: FormFieldType): FieldRenderer {
  return rendererRegistry[type] ?? textRenderer;
}
