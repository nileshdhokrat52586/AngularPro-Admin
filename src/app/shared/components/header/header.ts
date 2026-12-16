import { Component, EventEmitter, inject, OnDestroy, Output, output, signal } from '@angular/core';
import { Bell, LucideAngularModule, Menu } from 'lucide-angular';
import { Router, RouterLink } from '@angular/router';
import { Auth, NotificationService, Redux } from '../../../core/services';
import { logout } from '../../../store/auth/auth.slice';
import { toggleTheme } from '../../../store/theme/theme.slice';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [RouterLink, LucideAngularModule, DatePipe],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnDestroy {
  private authService = inject(Auth);
  private redux = inject(Redux);
  private router = inject(Router);
  private notificationService = inject(NotificationService);
  // @Output() menuClick = new EventEmitter<void>();
  private notificationTimer?: ReturnType<typeof setTimeout>;
  menuClick = output<void>();
  readonly Menu = Menu;
  readonly Bell = Bell;

  showNotifications = signal(false);
  notifications = this.notificationService.notifications;
  unreadCount = this.notificationService.unreadCount;

  toggleNotifications(): void {
    this.showNotifications.set(!this.showNotifications());
  }

  markAsRead(id: string): void {
    this.notificationService.markAsRead(id);
  }

  markAllAsRead(): void {
    this.notificationService.markAllAsRead();
  }
  clearNotifications(): void {
    this.notificationService.clearNotications();
    this.notificationTimer = setTimeout(() => {
      this.showNotifications.set(false);
    }, 2000);
  }

  constructor() {
    console.log(this.unreadCount());
  }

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
  ngOnDestroy(): void {
    if (this.notificationTimer) {
      clearTimeout(this.notificationTimer);
    }
  }
}
