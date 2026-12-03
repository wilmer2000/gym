import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { NgIcon } from '@ng-icons/core';
import { Input } from '../../../../core/modules/form/components/input/input.component';
import { Selector } from '../../../../core/modules/form/components/selector/selector.component';
import { StorageService } from '../../../../core/services/storage.service';
import {
  GOAL_CARDS,
  GOAL_LABELS,
  SEX_LABELS,
  SEX_OPTIONS,
} from '../../../profile/constants/profile.constant';
import { ProfileGoal, ProfileSex } from '../../../profile/interfaces/profile';
import { ProfileService } from '../../../profile/services/profile.service';
import { displayDay } from '../../../profile/utils/date';
import { ONBOARDING_SKIPPED_KEY } from '../../onboarding.guard';
import { AuroraBackgroundComponent } from '../../../../shared/components/aurora-background/aurora-background.component';
import { NgOptimizedImage } from '@angular/common';
import { Button } from '../../../../core/modules/form/components/button/button.component';

@Component({
  selector: 'app-onboarding',
  imports: [
    FormsModule,
    Input,
    Selector,
    NgIcon,
    AuroraBackgroundComponent,
    NgOptimizedImage,
    Button,
    RouterLink,
  ],
  templateUrl: './onboarding.component.html',
  host: {
    class: 'block w-full',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OnboardingPage {
  private readonly profileService = inject(ProfileService);
  private readonly router = inject(Router);
  private readonly storage = inject(StorageService);

  readonly steps = [0, 1, 2, 3, 4];
  readonly step = signal(0);
  readonly sexOptions = SEX_OPTIONS;
  readonly goals = GOAL_CARDS;
  readonly sexLabels = SEX_LABELS;
  readonly goalLabels = GOAL_LABELS;

  readonly name = signal('');
  readonly surname = signal('');
  readonly birthDate = signal('');
  readonly sex = signal<ProfileSex>('otro');
  readonly height = signal('');
  readonly weight = signal('');
  readonly goal = signal<ProfileGoal>('mantener');

  readonly birthDateLabel = computed(() => displayDay(this.birthDate()));
  readonly heightValue = computed(() => this.numeric(this.height()));
  readonly weightValue = computed(() => this.numeric(this.weight()));
  readonly heightInvalid = computed(() => {
    const value = this.heightValue();

    return value !== null && (value < 1 || value > 300);
  });
  readonly weightInvalid = computed(() => {
    const value = this.weightValue();

    return value !== null && value <= 0;
  });
  readonly canContinue = computed(() => {
    switch (this.step()) {
      case 1:
        return this.name().trim() !== '' && this.surname().trim() !== '' && this.birthDate() !== '';
      case 2:
        return (
          this.heightValue() !== null &&
          !this.heightInvalid() &&
          this.weightValue() !== null &&
          !this.weightInvalid()
        );
      default:
        return true;
    }
  });

  constructor() {
    const profile = this.profileService.getProfile();
    const lastWeight = this.profileService.listMeasurements()[0];

    this.name.set(profile?.name ?? '');
    this.surname.set(profile?.surname ?? '');
    this.birthDate.set(profile?.birthDate ?? '');
    this.sex.set(profile?.sex ?? 'otro');
    this.height.set(profile?.height == null ? '' : String(profile.height));
    this.weight.set(lastWeight ? String(lastWeight.weight) : '');
    this.goal.set(profile?.goal ?? 'mantener');
  }

  back(): void {
    this.step.update((step) => Math.max(0, step - 1));
  }

  next(): void {
    if (!this.canContinue()) {
      return;
    }

    if (this.step() === this.steps.length - 1) {
      this.finish();
      return;
    }

    this.step.update((step) => step + 1);
  }

  skip(): void {
    this.storage.setItem(ONBOARDING_SKIPPED_KEY, true);
    void this.router.navigate(['/app/dashboard']);
  }

  private finish(): void {
    const height = this.heightValue();
    const weight = this.weightValue();

    if (height === null || weight === null) {
      return;
    }

    this.profileService.completeOnboarding({
      name: this.name(),
      surname: this.surname(),
      birthDate: this.birthDate(),
      sex: this.sex(),
      height,
      weight,
      goal: this.goal(),
    });

    void this.router.navigate(['/app/dashboard']);
  }

  private numeric(value: string): number | null {
    const number = Number(value.replace(',', '.'));

    return value.trim() === '' || !Number.isFinite(number) ? null : number;
  }
}
