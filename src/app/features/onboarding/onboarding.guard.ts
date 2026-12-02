import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { StorageService } from '../../core/services/storage.service';
import { ProfileService } from '../profile/services/profile.service';

export const ONBOARDING_SKIPPED_KEY = 'onboarding-skipped';

/** Manda al onboarding mientras el perfil esté vacío y no se haya saltado. */
export const onboardingGuard: CanActivateFn = () => {
  const skipped = inject(StorageService).getItem<boolean>(ONBOARDING_SKIPPED_KEY);

  if (!inject(ProfileService).isProfileEmpty() || skipped) {
    return true;
  }

  return inject(Router).createUrlTree(['/onboarding']);
};
