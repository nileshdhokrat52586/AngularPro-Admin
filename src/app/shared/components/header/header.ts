import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Auth, Redux } from '../../../core/services';
import { logout } from '../../../store/auth/auth.slice';
import { toggleTheme } from '../../../store/theme/theme.slice';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  private authService = inject(Auth);
  private redux = inject(Redux);
  private router = inject(Router);

  onLogout() {
    this.authService.logout();
    this.redux.dispatch(logout());
    this.router.navigate(['./login']);
  }

  toggleDarkMode(): void {
    this.redux.dispatch(toggleTheme());
  }
}
