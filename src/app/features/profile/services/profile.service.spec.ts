import { TestBed } from '@angular/core/testing';
import { Measurement, Profile } from '../interfaces/profile';
import { MeasurementRepository } from '../repositories/measurement.repository';
import { ProfileRepository } from '../repositories/profile.repository';
import { today } from '../utils/date';
import { ProfileService } from './profile.service';

const profile = (overrides: Partial<Profile> = {}): Profile => ({
  id: 1,
  name: 'Ana',
  surname: 'García',
  birthDate: '1990-01-01',
  sex: 'F',
  height: 170,
  goal: 'mantener',
  experienceLevel: 'intermedio',
  trainingDaysPerWeek: 4,
  targetWeight: 60,
  targetCalories: 2000,
  targetProtein: 120,
  ...overrides,
});

describe('ProfileService', () => {
  let profiles: {
    findById: ReturnType<typeof vi.fn>;
    exists: ReturnType<typeof vi.fn>;
    create: ReturnType<typeof vi.fn>;
    update: ReturnType<typeof vi.fn>;
  };
  let measurements: {
    listByProfile: ReturnType<typeof vi.fn>;
    upsert: ReturnType<typeof vi.fn>;
    remove: ReturnType<typeof vi.fn>;
  };
  let service: ProfileService;

  beforeEach(() => {
    profiles = {
      findById: vi.fn().mockReturnValue(profile()),
      exists: vi.fn().mockReturnValue(true),
      create: vi.fn(),
      update: vi.fn(),
    };
    measurements = {
      listByProfile: vi.fn().mockReturnValue([]),
      upsert: vi.fn(),
      remove: vi.fn(),
    };

    TestBed.configureTestingModule({
      providers: [
        { provide: ProfileRepository, useValue: profiles },
        { provide: MeasurementRepository, useValue: measurements },
      ],
    });

    service = TestBed.inject(ProfileService);
  });

  it('reads the single profile row', () => {
    expect(service.getProfile()?.name).toBe('Ana');
    expect(profiles.findById).toHaveBeenCalledWith('1');
  });

  it('treats a missing or nameless profile as empty', () => {
    profiles.findById.mockReturnValue(null);

    expect(service.isProfileEmpty()).toBe(true);

    profiles.findById.mockReturnValue(profile({ name: ' ', surname: '' }));

    expect(service.isProfileEmpty()).toBe(true);

    profiles.findById.mockReturnValue(profile());

    expect(service.isProfileEmpty()).toBe(false);
  });

  it('creates the profile when it does not exist yet', () => {
    profiles.exists.mockReturnValue(false);
    const data = profile({ id: 2 });

    service.saveProfile(data);

    expect(profiles.create).toHaveBeenCalledWith(data);
    expect(profiles.update).not.toHaveBeenCalled();
  });

  it('updates the profile when it already exists', () => {
    const data = profile();

    service.saveProfile(data);

    expect(profiles.update).toHaveBeenCalledWith(data);
    expect(profiles.create).not.toHaveBeenCalled();
  });

  it('completes onboarding trimming names and keeping the advanced fields', () => {
    service.completeOnboarding({
      name: '  Ana  ',
      surname: '  García ',
      birthDate: '1990-01-01',
      sex: 'F',
      height: 170,
      weight: 62,
      goal: 'ganar_musculo',
    });

    expect(profiles.update).toHaveBeenCalledWith(
      expect.objectContaining({
        id: 1,
        name: 'Ana',
        surname: 'García',
        goal: 'ganar_musculo',
        experienceLevel: 'intermedio',
        trainingDaysPerWeek: 4,
        targetWeight: 60,
        targetCalories: 2000,
        targetProtein: 120,
      }),
    );
    expect(measurements.upsert).toHaveBeenCalledWith(
      expect.objectContaining({ profileId: 1, date: today(), weight: 62 }),
    );
  });

  it('updates today measurement instead of duplicating it', () => {
    const existing: Measurement = {
      id: 7,
      profileId: 1,
      date: today(),
      weight: 61,
      bodyFat: 20,
      notes: 'ayunas',
    };
    measurements.listByProfile.mockReturnValue([existing]);

    service.completeOnboarding({
      name: 'Ana',
      surname: 'García',
      birthDate: '1990-01-01',
      sex: 'F',
      height: 170,
      weight: 63,
      goal: 'mantener',
    });

    expect(measurements.upsert).toHaveBeenCalledWith({
      id: 7,
      profileId: 1,
      date: today(),
      weight: 63,
      bodyFat: 20,
      notes: 'ayunas',
    });
  });

  it('lists and removes measurements', () => {
    service.listMeasurements();
    service.removeMeasurement(7);

    expect(measurements.listByProfile).toHaveBeenCalledWith(1, undefined);
    expect(measurements.remove).toHaveBeenCalledWith('7');
  });
});
