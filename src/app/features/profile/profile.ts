import { Component, inject, OnInit, signal } from '@angular/core';
import { Auth } from '../../core/services';
import { AuthUser } from '../../models/auth.model';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile implements OnInit {
  private auth = inject(Auth);

  user = signal<AuthUser | null>(null);
  loading = signal(false);
  errorMessage = signal('');

  ngOnInit(): void {
    this.loadProfile();
  }
  loadProfile(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.auth
      .getCurrentUser()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (res) => {
          console.log(res);
          this.user.set(res);
        },
        error: () => {
          this.errorMessage.set('Unable to load profile');
        },
      });
  }
}
