import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../../../core/services/auth.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
  private fb = inject(FormBuilder);
  private authService = inject(Auth);
  private router = inject(Router);

  loading = false;
  errorMessage = '';
  successMessage = '';

  signupForm = this.fb.nonNullable.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    age: [18, [Validators.required, Validators.min(18)]],
    gender: ['male', Validators.required],
    email: ['', Validators.required, Validators.email],
    username: ['', Validators.required, Validators.minLength(4)],
    password: ['', Validators.required, Validators.minLength(6)],
  });

  onSubmit(): void {
    if (this.signupForm.invalid) {
      this.signupForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    ((this.successMessage = ''),
      this.authService.signup(this.signupForm.getRawValue()).subscribe({
        next: (response) => {
          this.loading = false;
          this.successMessage = 'Account created successfully';
          console.log('signup response', response);

          setTimeout(() => {
            this.router.navigate(['./login']);
          }, 1500);
        },
        error: () => {
          this.loading = false;
          this.errorMessage = 'Unable to create account. please try again.';
        },
      }));
  }
}
