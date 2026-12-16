export type NotitificationType = 'user' | 'post' | 'system' | 'profile';

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: NotitificationType;
  isRead: boolean;
  createdAt: string;
}

export interface ActivityLog {
  id: string;
  action: string;
  description: string;
  type: NotitificationType;
  createdAt: string;
}
