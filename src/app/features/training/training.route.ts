import { Routes } from '@angular/router';
import { trainingActiveGuard } from './guards/training-active.guard';

export const trainingRoutes: Routes = [
  {
    path: 'training',
    children: [
      {
        path: '',
        canDeactivate: [trainingActiveGuard],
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
