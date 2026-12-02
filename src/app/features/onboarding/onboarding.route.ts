import { Routes } from '@angular/router';

export const onboardingRoutes: Routes = [
  {
    path: 'onboarding',
    loadComponent: () =>
      import('./components/onboarding/onboarding.component').then((m) => m.OnboardingPage),
  },
];
