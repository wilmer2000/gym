import { Routes } from '@angular/router';

export const trainingRoutes: Routes = [
  {
    path: 'training',
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./components/training/training.component').then((m) => m.TrainingPage),
      },
      {
        path: 'history',
        loadComponent: () =>
          import('./components/training-history/training-history.component').then(
            (m) => m.TrainingHistoryPage,
          ),
      },
    ],
  },
];
