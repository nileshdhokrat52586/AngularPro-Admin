import { Component, EventEmitter, inject, Output, output } from '@angular/core';
import { LucideAngularModule, Menu } from 'lucide-angular';
import { Router, RouterLink } from '@angular/router';
import { Auth, Redux } from '../../../core/services';
import { logout } from '../../../store/auth/auth.slice';
import { toggleTheme } from '../../../store/theme/theme.slice';

@Component({
  selector: 'app-header',
  imports: [RouterLink,LucideAngularModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  private authService = inject(Auth);
  private redux = inject(Redux);
  private router = inject(Router);
  // @Output() menuClick = new EventEmitter<void>();
  menuClick = output<void>();
  readonly Menu = Menu;
  onLogout() {
    this.authService.logout();
    this.redux.dispatch(logout());
    this.router.navigate(['./login']);
  }
  onMenuClick() {
    this.menuClick.emit();
  }

  toggleDarkMode(): void {
    this.redux.dispatch(toggleTheme());
  }
}
