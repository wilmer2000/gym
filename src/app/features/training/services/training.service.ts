import { inject, Injectable } from '@angular/core';
import { ExercisesService } from '../../exercises/services/exercises.service';
import { PlanExerciseRepository } from '../../plans/repositories/plan-exercise.repository';
import { PlanRepository } from '../../plans/repositories/plan.repository';
import { MeasurementRepository } from '../../profile/repositories/measurement.repository';
import {
  TrainingExerciseRow,
  TrainingPreview,
  TrainingSession,
  TrainingSummary,
} from '../interfaces/training';
import { TrainingExerciseRepository } from '../repositories/training-exercise.repository';
import { TrainingSessionRepository } from '../repositories/training-session.repository';
import { TrainingSetRepository } from '../repositories/training-set.repository';

// The single point components use to run a training session and read its log.
@Injectable({ providedIn: 'root' })
export class TrainingService {
  private readonly sessions = inject(TrainingSessionRepository);
  private readonly exercises = inject(TrainingExerciseRepository);
  private readonly sets = inject(TrainingSetRepository);
  private readonly plans = inject(PlanRepository);
  private readonly planExercises = inject(PlanExerciseRepository);
  private readonly catalog = inject(ExercisesService);
  private readonly measurements = inject(MeasurementRepository);

  readonly profileId = 1;

  current(): TrainingSession | null {
    return this.sessions.findActive();
  }

  // Readonly summary of a plan before starting: its exercises in plan order.
  preview(planId: number): TrainingPreview | null {
    const plan = this.plans.findById(String(planId));

    if (!plan) {
      return null;
    }

    const names = this.catalogNames();

    return {
      planId: plan.id,
      planName: plan.name,
      exercises: this.planExercises.listByPlan(plan.id).map((exercise) => ({
        exerciseId: exercise.exerciseId,
        name: names.get(exercise.exerciseId) ?? exercise.exerciseId,
        sets: exercise.sets,
        reps: exercise.reps,
      })),
    };
  }

  // One session at a time: if one is running, that is the one returned.
  start(planId: number): number | null {
    const active = this.current();

    if (active) {
      return active.id;
    }

    const plan = this.plans.findById(String(planId));

    if (!plan) {
      return null;
    }

    return this.sessions.start({
      planId: plan.id,
      planName: plan.name,
      bodyWeight: this.measurements.listByProfile(this.profileId)[0]?.weight ?? null,
      exercises: this.planExercises.listByPlan(plan.id),
    });
  }

  rows(sessionId: number): TrainingExerciseRow[] {
    const names = this.catalogNames();
    const sets = this.sets.listBySession(sessionId);

    return this.exercises.listBySession(sessionId).map((exercise) => {
      const lastWeights = this.sets.lastWeights(exercise.exerciseId);

      return {
        ...exercise,
        name: names.get(exercise.exerciseId) ?? exercise.exerciseId,
        setRows: sets
          .filter((set) => set.trainingExerciseId === exercise.id)
          .map((set) => ({ ...set, lastWeight: lastWeights.get(set.setIndex) ?? null })),
      };
    });
  }

  completeSet(setId: number, weight: number): void {
    this.sets.complete(setId, weight);
  }

  complete(id: number): void {
    this.exercises.complete(id);
  }

  finish(sessionId: number): void {
    this.sessions.finish(sessionId);
  }

  // Cancel rollback and history delete: the exercise rows go with the session.
  remove(sessionId: number): void {
    this.sessions.remove(String(sessionId));
  }

  history(): TrainingSummary[] {
    return this.sessions
      .findAll()
      .filter((session) => session.finishedAt !== null)
      .map((session) => {
        const rows = this.exercises.listBySession(session.id);
        const reps = new Map(rows.map((row) => [row.id, row.reps]));

        return {
          session,
          exercises: rows.length,
          completed: rows.filter((row) => row.completedAt !== null).length,
          volume: Math.round(
            this.sets
              .listBySession(session.id)
              .reduce(
                (total, set) => total + (set.weight ?? 0) * (reps.get(set.trainingExerciseId) ?? 0),
                0,
              ),
          ),
          duration: (session.finishedAt ?? session.startedAt) - session.startedAt,
        };
      });
  }

  private catalogNames(): Map<string, string> {
    return new Map(this.catalog.list.map((exercise) => [exercise.id, exercise.name]));
  }
}
