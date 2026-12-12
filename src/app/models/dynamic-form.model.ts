import { ValidatorFn } from '@angular/forms';

export interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'number' | 'textarea' | 'password';
  placehoder?: string;
  validators?: ValidatorFn[];
}

export interface FormConfig {
  title: string;
  submitLabel: string;
  fields: FormField[];
}
