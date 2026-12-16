import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

/** Route must declare data: { role: 'USER' | 'VENDOR' } */
export const roleGuard: CanActivateFn = route => {
  const auth = inject(AuthService);
  if (auth.role() === route.data['role']) return true;
  return inject(Router).createUrlTree([auth.isLoggedIn() ? auth.dashboardLink() : '/login']);
};
