import { ValidatorFn } from '@angular/forms';

export interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'number' | 'textarea' | 'select';
  placeholder?: string;
  validators?: ValidatorFn[];
  options?: { label: string; value: string }[];
  hint?: string;
}

export interface FormConfig {
  title: string;
  submitLabel: string;
  fields: FormField[];
}
