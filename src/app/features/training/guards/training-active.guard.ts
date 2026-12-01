import { inject } from '@angular/core';
import { CanDeactivateFn } from '@angular/router';
import { TrainingService } from '../services/training.service';

// A running session is left only from the page itself: Terminar or the X.
export const trainingActiveGuard: CanDeactivateFn<unknown> = () =>
  inject(TrainingService).current() === null;
