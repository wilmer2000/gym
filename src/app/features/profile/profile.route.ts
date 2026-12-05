import { Routes } from '@angular/router';

export const profileRoutes: Routes = [
  {
    path: 'profile',
    loadComponent: () =>
      import('../../core/components/page-base/page-base.component').then((m) => m.PageBase),
    data: {
      tabs: [
        { id: 'profile', label: 'Perfil', link: '/app/profile' },
        { id: 'measurements', label: 'Mediciones', link: '/app/profile/measurements' },
        { id: 'config', label: 'Config', link: '/app/profile/config' },
      ],
    },
    children: [
      {
        path: '',
        title: 'Perfil',
        loadComponent: () =>
          import('./components/profile-form/profile-form.component').then((m) => m.ProfileFormPage),
      },
      {
        path: 'measurements',
        title: 'Mediciones',
        loadComponent: () =>
          import('./components/measurements-list/measurements-list.component').then(
            (m) => m.MeasurementsListPage,
          ),
      },
      {
        path: 'config',
        title: 'Configuración',
        loadComponent: () =>
          import('../../core/modules/config/components/config/config.component').then(
            (m) => m.Config,
          ),
      },
    ],
  },
];
