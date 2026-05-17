export function useFieldA11y(formId: string, fieldName: string) {
  const inputId = `${formId}-${fieldName}`;
  const descriptionId = `${inputId}-description`;

  return {
    inputId,
    descriptionId,
  };
}
