import { Routes } from '@angular/router';

export const profileRoutes: Routes = [
  {
    path: 'profile',
    loadComponent: () =>
      import('./components/profile/profile.component').then((m) => m.ProfilePage),
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'profile',
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./components/profile-view/profile-view.component').then((m) => m.ProfileViewPage),
      },
      {
        path: 'config',
        loadComponent: () =>
          import('../../core/modules/config/components/config/config.component').then(
            (m) => m.Config,
          ),
      },
      {
        path: 'edit',
        loadComponent: () =>
          import('./components/profile-form/profile-form.component').then((m) => m.ProfileFormPage),
      },
      {
        path: 'measurements',
        loadComponent: () =>
          import('./components/measurements-list/measurements-list.component').then(
            (m) => m.MeasurementsListPage,
          ),
      },
    ],
  },
];
