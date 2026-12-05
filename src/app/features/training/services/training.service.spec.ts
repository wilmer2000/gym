import { TestBed } from '@angular/core/testing';
import { ExercisesService } from '../../exercises/services/exercises.service';
import { MeasurementRepository } from '../../profile/repositories/measurement.repository';
import { PlanExercise, Plan } from '../../plans/interfaces/plan';
import { PlanExerciseRepository } from '../../plans/repositories/plan-exercise.repository';
import { PlanRepository } from '../../plans/repositories/plan.repository';
import { TrainingExercise, TrainingSession, TrainingSet } from '../interfaces/training';
import { TrainingExerciseRepository } from '../repositories/training-exercise.repository';
import { TrainingSessionRepository } from '../repositories/training-session.repository';
import { TrainingSetRepository } from '../repositories/training-set.repository';
import { TrainingService } from './training.service';

const plan: Plan = {
  id: 1,
  name: 'Push',
  description: null,
  active: true,
  createdAt: 0,
  updatedAt: 0,
};

const planExercise: PlanExercise = {
  id: 10,
  planId: 1,
  exerciseId: 'bench-press',
  reps: 8,
  sets: 2,
  sortOrder: 0,
};

const session = (overrides: Partial<TrainingSession> = {}): TrainingSession => ({
  id: 1,
  planId: 1,
  planName: 'Push',
  startedAt: 1_000,
  finishedAt: null,
  bodyWeight: null,
  notes: null,
  ...overrides,
});

const exercise = (overrides: Partial<TrainingExercise> = {}): TrainingExercise => ({
  id: 10,
  sessionId: 1,
  exerciseId: 'bench-press',
  reps: 8,
  sets: 2,
  sortOrder: 0,
  weight: null,
  startedAt: null,
  completedAt: null,
  ...overrides,
});

const set = (overrides: Partial<TrainingSet> = {}): TrainingSet => ({
  id: 1,
  trainingExerciseId: 10,
  setIndex: 1,
  weight: null,
  completedAt: null,
  ...overrides,
});

describe('TrainingService', () => {
  let sessions: Record<string, ReturnType<typeof vi.fn>>;
  let exercises: Record<string, ReturnType<typeof vi.fn>>;
  let sets: Record<string, ReturnType<typeof vi.fn>>;
  let plans: Record<string, ReturnType<typeof vi.fn>>;
  let planExercises: Record<string, ReturnType<typeof vi.fn>>;
  let measurements: Record<string, ReturnType<typeof vi.fn>>;
  let service: TrainingService;

  beforeEach(() => {
    sessions = {
      findActive: vi.fn().mockReturnValue(null),
      start: vi.fn().mockReturnValue(42),
      findAll: vi.fn().mockReturnValue([]),
      finish: vi.fn(),
      remove: vi.fn(),
    };
    exercises = {
      listBySession: vi.fn().mockReturnValue([]),
      complete: vi.fn(),
    };
    sets = {
      listBySession: vi.fn().mockReturnValue([]),
      lastWeights: vi.fn().mockReturnValue(new Map()),
      complete: vi.fn(),
    };
    plans = { findById: vi.fn().mockReturnValue(plan) };
    planExercises = { listByPlan: vi.fn().mockReturnValue([planExercise]) };
    measurements = { listByProfile: vi.fn().mockReturnValue([{ weight: 80 }]) };

    TestBed.configureTestingModule({
      providers: [
        { provide: TrainingSessionRepository, useValue: sessions },
        { provide: TrainingExerciseRepository, useValue: exercises },
        { provide: TrainingSetRepository, useValue: sets },
        { provide: PlanRepository, useValue: plans },
        { provide: PlanExerciseRepository, useValue: planExercises },
        { provide: MeasurementRepository, useValue: measurements },
        {
          provide: ExercisesService,
          useValue: { list: [{ id: 'bench-press', name: 'Press banca' }] },
        },
      ],
    });

    service = TestBed.inject(TrainingService);
  });

  it('returns the running session', () => {
    sessions['findActive'].mockReturnValue(session({ id: 9 }));

    expect(service.current()?.id).toBe(9);
  });

  it('returns no preview when the plan does not exist', () => {
    plans['findById'].mockReturnValue(null);

    expect(service.preview(99)).toBeNull();
  });

  it('previews the plan exercises with catalog names', () => {
    planExercises['listByPlan'].mockReturnValue([
      planExercise,
      { ...planExercise, id: 11, exerciseId: 'unknown' },
    ]);

    expect(service.preview(1)).toEqual({
      planId: 1,
      planName: 'Push',
      exercises: [
        { exerciseId: 'bench-press', name: 'Press banca', sets: 2, reps: 8 },
        { exerciseId: 'unknown', name: 'unknown', sets: 2, reps: 8 },
      ],
    });
  });

  it('reuses the running session instead of starting another one', () => {
    sessions['findActive'].mockReturnValue(session({ id: 9 }));

    expect(service.start(1)).toBe(9);
    expect(sessions['start']).not.toHaveBeenCalled();
  });

  it('returns null when starting a plan that does not exist', () => {
    plans['findById'].mockReturnValue(null);

    expect(service.start(99)).toBeNull();
    expect(sessions['start']).not.toHaveBeenCalled();
  });

  it('starts a session copying the plan exercises and the last weight', () => {
    expect(service.start(1)).toBe(42);
    expect(sessions['start']).toHaveBeenCalledWith({
      planId: 1,
      planName: 'Push',
      bodyWeight: 80,
      exercises: [planExercise],
    });
  });

  it('groups sets under their exercise with the last known weights', () => {
    exercises['listBySession'].mockReturnValue([
      exercise(),
      exercise({ id: 11, exerciseId: 'unknown' }),
    ]);
    sets['listBySession'].mockReturnValue([
      set({ id: 1, setIndex: 1, weight: 50 }),
      set({ id: 2, setIndex: 2, weight: 55 }),
    ]);
    sets['lastWeights'].mockReturnValue(new Map([[1, 45]]));

    const [row, unknown] = service.rows(1);

    expect(row.name).toBe('Press banca');
    expect(row.setRows.map((item) => item.lastWeight)).toEqual([45, null]);
    expect(unknown.name).toBe('unknown');
  });

  it('summarizes only finished sessions with volume and duration', () => {
    sessions['findAll'].mockReturnValue([
      session({ id: 1, startedAt: 1_000, finishedAt: 61_000 }),
      session({ id: 2, finishedAt: null }),
    ]);
    exercises['listBySession'].mockReturnValue([
      exercise({ id: 10, completedAt: 5_000 }),
      exercise({ id: 11, completedAt: null }),
    ]);
    sets['listBySession'].mockReturnValue([
      set({ id: 1, trainingExerciseId: 10, weight: 50 }),
      set({ id: 2, trainingExerciseId: 11, weight: 55 }),
    ]);

    expect(service.history()).toEqual([
      {
        session: session({ id: 1, startedAt: 1_000, finishedAt: 61_000 }),
        exercises: 2,
        completed: 1,
        volume: 840,
        duration: 60_000,
      },
    ]);
  });

  it('delegates set, exercise, session and delete actions', () => {
    service.completeSet(1, 60);
    service.complete(10);
    service.finish(1);
    service.remove(2);

    expect(sets['complete']).toHaveBeenCalledWith(1, 60);
    expect(exercises['complete']).toHaveBeenCalledWith(10);
    expect(sessions['finish']).toHaveBeenCalledWith(1);
    expect(sessions['remove']).toHaveBeenCalledWith('2');
  });
});
