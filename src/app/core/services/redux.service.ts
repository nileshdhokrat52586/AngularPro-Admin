import { Injectable } from '@angular/core';
import { distinctUntilChanged, Observable } from 'rxjs';
import { AuthState } from '../../store/auth/auth.slice';
import { store } from '../../store';
import { DashboardState } from '../../store/dashboard/dashboard.slice';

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

  dispatch = store.dispatch;
}
