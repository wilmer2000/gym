import { inject, Injectable } from '@angular/core';
import { DateRange } from '../../../core/modules/form/components/range-date/range-date.component';
import { Measurement, MeasurementInput, OnboardingInput, Profile } from '../interfaces/profile';
import { MeasurementRepository } from '../repositories/measurement.repository';
import { ProfileRepository } from '../repositories/profile.repository';
import { today } from '../utils/date';

// The single point components use to read and write profile data.
@Injectable({ providedIn: 'root' })
export class ProfileService {
  private readonly profiles = inject(ProfileRepository);
  private readonly measurements = inject(MeasurementRepository);

  readonly profileId = 1;

  getProfile(): Profile | null {
    return this.profiles.findById(String(this.profileId));
  }

  // The seed always creates the row, so "empty" means no name and no surname yet.
  isProfileEmpty(): boolean {
    const profile = this.getProfile();

    return !profile || (profile.name.trim() === '' && profile.surname.trim() === '');
  }

  completeOnboarding(input: OnboardingInput): void {
    const current = this.getProfile();

    this.saveProfile({
      id: this.profileId,
      name: input.name.trim(),
      surname: input.surname.trim(),
      birthDate: input.birthDate,
      sex: input.sex,
      height: input.height,
      goal: input.goal,
      experienceLevel: current?.experienceLevel ?? 'principiante',
      trainingDaysPerWeek: current?.trainingDaysPerWeek ?? 3,
      targetWeight: current?.targetWeight ?? null,
      targetCalories: current?.targetCalories ?? null,
      targetProtein: current?.targetProtein ?? null,
    });
    this.saveWeight(input.weight);
  }

  saveProfile(profile: Profile): void {
    if (this.profiles.exists(String(profile.id))) {
      this.profiles.update(profile);

      return;
    }

    this.profiles.create(profile);
  }

  listMeasurements(range?: DateRange): Measurement[] {
    return this.measurements.listByProfile(this.profileId, range);
  }

  saveMeasurement(input: MeasurementInput): void {
    this.measurements.upsert(input);
  }

  removeMeasurement(id: number): void {
    this.measurements.remove(String(id));
  }

  // Running onboarding again updates today's weight instead of duplicating it.
  private saveWeight(weight: number): void {
    const date = today();
    const existing = this.listMeasurements().find((measurement) => measurement.date === date);

    this.saveMeasurement({
      id: existing?.id,
      profileId: this.profileId,
      date,
      weight,
      bodyFat: existing?.bodyFat ?? null,
      notes: existing?.notes ?? null,
    });
  }
}
