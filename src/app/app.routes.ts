// src/app/app.routes.ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    // lazy-load the Home standalone component
    loadComponent: () => import('./pages/home/home').then(m => m.HomeComponent)
  },
  {
    path: 'users',
    loadComponent: () => import('./pages/users/users').then(m => m.UsersComponent)
  },
  {
    path: 'profile',
    loadComponent: () => import('./pages/profile/profile').then(m => m.ProfileComponent)
  },
  {
    path: 'components',
    loadComponent: () =>
      import('./pages/components/components-demo').then(m => m.ComponentsDemo)
  },
  // fallback
  { path: '**', redirectTo: '' }
];