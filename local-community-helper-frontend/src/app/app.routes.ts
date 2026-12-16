import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent) },
  { path: 'login', loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent) },
  { path: 'register', loadComponent: () => import('./features/auth/register/register.component').then(m => m.RegisterComponent) },
  { path: 'services', loadComponent: () => import('./features/services/service-list/service-list.component').then(m => m.ServiceListComponent) },
  { path: 'services/:id', loadComponent: () => import('./features/services/service-detail/service-detail.component').then(m => m.ServiceDetailComponent) },
  { path: 'dashboard/user', canActivate: [authGuard, roleGuard], data: { role: 'USER' },
    loadComponent: () => import('./features/dashboard/user-dashboard/user-dashboard.component').then(m => m.UserDashboardComponent) },
  { path: 'dashboard/vendor', canActivate: [authGuard, roleGuard], data: { role: 'VENDOR' },
    loadComponent: () => import('./features/dashboard/vendor-dashboard/vendor-dashboard.component').then(m => m.VendorDashboardComponent) },
  { path: '**', redirectTo: '' }
];
