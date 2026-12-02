import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';

/** La landing no debe verse desde la app instalada: redirige a la app. */
export const installedGuard: CanMatchFn = () => {
  const installed = window.matchMedia('(display-mode: standalone)').matches;

  return installed ? inject(Router).createUrlTree(['app']) : true;
};
