export type FormActionsAlign = 'left' | 'right' | 'between';

export interface FormActionsConfig {
  align?: FormActionsAlign;
  sticky?: boolean;
  submitLabel?: string;
  submittingLabel?: string;
}
