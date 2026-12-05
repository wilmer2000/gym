import { TestBed } from '@angular/core/testing';
import { PlanExerciseRepository } from '../../plans/repositories/plan-exercise.repository';
import { PlanRepository } from '../../plans/repositories/plan.repository';
import { PlanWeekdayRepository } from '../../plans/repositories/plan-weekday.repository';
import { Plan, PlanExercise, PlanWeekday } from '../../plans/interfaces/plan';
import { DashboardService } from './dashboard.service';

const plan = (id: number, name: string): Plan => ({
  id,
  name,
  description: null,
  active: true,
  createdAt: 0,
  updatedAt: 0,
});

const weekday = (id: number, planId: number, dayOfWeek: number): PlanWeekday => ({
  id,
  planId,
  dayOfWeek,
});

const planExercise = (id: number, planId: number): PlanExercise => ({
  id,
  planId,
  exerciseId: 'bench-press',
  reps: 10,
  sets: 3,
  sortOrder: 0,
});

describe('DashboardService', () => {
  const today = new Date().getDay();
  const otherDay = (today + 2) % 7;
  const plans = [plan(1, 'Push'), plan(2, 'Legs')];
  const weekdays: Record<number, PlanWeekday[]> = {
    1: [weekday(1, 1, 1), weekday(2, 1, today)],
    2: [weekday(3, 2, otherDay)],
  };
  const exercises: Record<number, PlanExercise[]> = {
    1: [planExercise(1, 1), planExercise(2, 1)],
    2: [planExercise(3, 2)],
  };
  let service: DashboardService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: PlanRepository,
          useValue: { listActive: vi.fn(() => plans) },
        },
        {
          provide: PlanWeekdayRepository,
          useValue: { listByPlan: vi.fn((id: number) => weekdays[id] ?? []) },
        },
        {
          provide: PlanExerciseRepository,
          useValue: { listByPlan: vi.fn((id: number) => exercises[id] ?? []) },
        },
      ],
    });

    service = TestBed.inject(DashboardService);
  });

  it('lists only the plans scheduled for today', () => {
    expect(service.plansToday().map((item) => item.name)).toEqual(['Push']);
  });

  it('builds one row per plan with its schedule summary and exercise count', () => {
    const [row] = service.rows();

    expect(row.plan.name).toBe('Push');
    expect(row.exercises).toBe(2);
    expect(row.summary).toContain('Lun');
  });

  it('lists each weekday used by the active plans once', () => {
    expect(service.dayOfWeeks()).toEqual([...new Set([1, today, otherDay])]);
  });
});
