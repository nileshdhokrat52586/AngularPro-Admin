import {
  Component,
  EventEmitter,
  inject,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
} from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { FormConfig } from '../../../models/dynamic-form.model';
import { LucideAngularModule, X } from 'lucide-angular';

@Component({
  selector: 'app-dynamic-form',
  standalone: true,
  imports: [ReactiveFormsModule, LucideAngularModule],
  templateUrl: './dynamic-form..html',
  styleUrl: './dynamic-form.css',
})
export class DynamicForm implements OnChanges {
  private fb = inject(FormBuilder);
  readonly X = X;

  @Input() config!: FormConfig;
  @Input() initialData: Record<string, any> | null = null;

  @Output() formSubmit = new EventEmitter<any>();
  @Output() cancel = new EventEmitter<void>();

  form!: FormGroup;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['config'] && this.config) {
      const controls: Record<string, FormControl> = {};

      this.config.fields.forEach((field) => {
        controls[field.name] = new FormControl(
          this.initialData?.[field.name] ?? (field.type === 'number' ? null : ''),
          field.validators ?? [],
        );
      });

      this.form = new FormGroup(controls);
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

  onCancel() {
    this.cancel.emit();
  }
  onClose(): void {
    this.form.reset();
    this.cancel.emit();
  }
}
