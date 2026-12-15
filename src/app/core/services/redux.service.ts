import { Injectable } from '@angular/core';
import { distinctUntilChanged, Observable } from 'rxjs';
import { AuthState } from '../../store/auth/auth.slice';
import { store } from '../../store';
import { DashboardState } from '../../store/dashboard/dashboard.slice';
import { ThemeState } from '../../store/theme/theme.slice';
import { UsersState } from '../../store/users/users.slice';
import { PostState } from '../../store/posts/posts.slice';

@Injectable({
  providedIn: 'root',
})
export class Redux {
  auth$: Observable<AuthState> = new Observable<AuthState>((Subscriber) => {
    const emitState = () => {
      Subscriber.next(store.getState().auth);
    };

    emitState();
    const unsubscribe = store.subscribe(emitState);
    return unsubscribe;
  }).pipe(distinctUntilChanged());
  getAuthState(): AuthState {
    return store.getState().auth;
  }

  dashboard$: Observable<DashboardState> = new Observable<DashboardState>((subscriber) => {
    const emitState = () => subscriber.next(store.getState().dashboard);
    emitState();
    const unsubscribe = store.subscribe(emitState);
    return unsubscribe;
  }).pipe(distinctUntilChanged());

  theme$: Observable<ThemeState> = new Observable<ThemeState>((subscriber) => {
    const emitState = () => subscriber.next(store.getState().theme);
    emitState();
    const unsubscribe = store.subscribe(emitState);
    return unsubscribe;
  }).pipe(distinctUntilChanged());

  users$: Observable<UsersState> = new Observable<UsersState>((subscriber) => {
    const emitState = () => subscriber.next(store.getState().users);
    emitState();
    const unsubscribe = store.subscribe(emitState);
    return unsubscribe;
  }).pipe(distinctUntilChanged());

  posts$: Observable<PostState> = new Observable<PostState>((subcriber) => {
    const emitState = () => subcriber.next(store.getState().posts);
    emitState();
    const unsubscribe = store.subscribe(emitState);
    return unsubscribe;
  }).pipe(distinctUntilChanged());

  dispatch = store.dispatch;
}
