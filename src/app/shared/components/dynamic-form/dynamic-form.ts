import {
  Component,
  EventEmitter,
  inject,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
} from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { FormConfig } from '../../../models/dynamic-form.model';

@Component({
  selector: 'app-dynamic-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './dynamic-form..html',
  styleUrl: './dynamic-form.css',
})
export class DynamicForm implements OnChanges {
  ngOnChanges(changes: SimpleChanges): void {
    throw new Error('Method not implemented.');
  }
  private fb = inject(FormBuilder);

  @Input() config!: FormConfig;
  @Input() initialData: Record<string, any> = {};

  @Output() formSubmit = new EventEmitter<any>();

  form!: FormGroup;

  ngOnChange(changes: SimpleChanges) {
    if (changes['config'] && this.config) {
      const controls: Record<string, any> = {};

      this.config.fields.forEach((field) => {
        controls[field.name] = [this.initialData?.[field.name] ?? '', field.validators ?? []];
      });
      this.form = this.fb.group(controls);
    }
    if (changes['initialData'] && this.form) {
      this.form.patchValue(this.initialData ?? {});
    }
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.formSubmit.emit(this.form.getRawValue());
  }
}
