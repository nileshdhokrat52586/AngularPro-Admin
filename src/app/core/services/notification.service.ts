import { computed, Injectable, signal } from '@angular/core';
import { ActivityLog, AppNotification } from '../../models/notification.model';

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  private readonly notificationstate = signal<AppNotification[]>([]);
  private readonly activitesState = signal<ActivityLog[]>([]);

  notifications = this.notificationstate.asReadonly();
  activities = this.activitesState.asReadonly();

  unreadCount = computed(() => this.notificationstate().filter((item) => !item.isRead).length);

  constructor() {
    this.loadNotifications();
  }

  private loadNotifications(): void {
    try {
      const savedNotifications = localStorage.getItem('angularpro_notifications');
      if (savedNotifications) {
        this.notificationstate.set(JSON.parse(savedNotifications));
      }
    } catch {
      console.error('Unable to load notifications.');
    }
  }

  private saveNotifications(): void {
    localStorage.setItem('angularpro_notifications', JSON.stringify(this.notificationstate()));
    localStorage.setItem('angularpro_activities', JSON.stringify(this.activitesState()));
  }

  addNotification(title: string, message: string, type: AppNotification['type'] = 'system'): void {
    const notification: AppNotification = {
      id: crypto.randomUUID(),
      title,
      message,
      type,
      isRead: false,
      createdAt: new Date().toISOString(),
    };
    this.notificationstate.update((items) => [notification, ...items]);
    this.saveNotifications();
  }

  markAsRead(id: string): void {
    this.notificationstate.update((items) =>
      items.map((item) => (item.id === id ? { ...item, isRead: true } : item)),
    );

    this.saveNotifications();
  }

  markAllAsRead(): void {
    this.notificationstate.update((items) => items.map((item) => ({ ...item, isRead: true })));
    this.saveNotifications();
  }

  clearNotications(): void {
    this.notificationstate.set([]);
    this.saveNotifications();
  }

  addActivity(action: string, description: string, type: ActivityLog['type'] = 'system') {
    const activity: ActivityLog = {
      id: crypto.randomUUID(),
      action,
      description,
      type,
      createdAt: new Date().toISOString(),
    };
    this.activitesState.update((items) => [activity, ...items]);
    this.saveNotifications();
  }
}
