import { Routes } from '@angular/router';
import { configRoutes } from './core/modules/config/config.route';
import { installedGuard } from './core/guards/installed.guard';
import { dashboardRoutes } from './features/dashboard/dashboard.route';
import { exercisesRoutes } from './features/exercises/exercises.route';
import { onboardingGuard } from './features/onboarding/onboarding.guard';
import { onboardingRoutes } from './features/onboarding/onboarding.route';
import { plansRoutes } from './features/plans/plans.route';
import { profileRoutes } from './features/profile/profile.route';
import { trainingRoutes } from './features/training/training.route';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    canMatch: [installedGuard],
    loadComponent: () =>
      import('./core/components/landing/landing.component').then((m) => m.Landing),
  },
  ...onboardingRoutes,
  {
    path: 'app',
    canActivate: [onboardingGuard],
    loadComponent: () => import('./core/components/layout/base/base.component').then((m) => m.Base),
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'dashboard',
      },
      ...dashboardRoutes,
      ...plansRoutes,
      ...trainingRoutes,
      ...exercisesRoutes,
      ...profileRoutes,
      ...configRoutes,
      {
        path: '**',
        redirectTo: '',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'app',
    pathMatch: 'full',
  },
];
