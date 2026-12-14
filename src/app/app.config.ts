import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './core/interceptors/auth-interceptor';
import { Auth, Redux } from './core/services';
import { firstValueFrom, tap } from 'rxjs';
import { loginSuccess } from './store/auth/auth.slice';
import { provideCharts, withDefaultRegisterables } from 'ng2-charts';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor])),
    provideAppInitializer(() => {
      const auth = inject(Auth);
      const redux = inject(Redux);
      return firstValueFrom(
        auth.restoreSession().pipe(
          tap((user) => {
            if (user) {
              redux.dispatch(loginSuccess(user));
            }
          }),
        ),
      );
    }),
    provideCharts(withDefaultRegisterables()),
  ],
};
