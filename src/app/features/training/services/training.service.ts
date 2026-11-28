import { inject, Injectable } from '@angular/core';
import { ExerciseRepository } from '../../exercises/repositories/exercise.repository';
import { PlanExerciseRepository } from '../../plans/repositories/plan-exercise.repository';
import { PlanRepository } from '../../plans/repositories/plan.repository';
import { MeasurementRepository } from '../../profile/repositories/measurement.repository';
import {
  TrainingExerciseRow,
  TrainingProgress,
  TrainingSession,
  TrainingSummary,
} from '../interfaces/training';
import { TrainingExerciseRepository } from '../repositories/training-exercise.repository';
import { TrainingSessionRepository } from '../repositories/training-session.repository';

// The single point components use to run a training session and read its log.
@Injectable({ providedIn: 'root' })
export class TrainingService {
  private readonly sessions = inject(TrainingSessionRepository);
  private readonly exercises = inject(TrainingExerciseRepository);
  private readonly plans = inject(PlanRepository);
  private readonly planExercises = inject(PlanExerciseRepository);
  private readonly catalog = inject(ExerciseRepository);
  private readonly measurements = inject(MeasurementRepository);

  readonly profileId = 1;

  current(): TrainingSession | null {
    return this.sessions.findActive();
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
    const names = new Map(this.catalog.listAll().map((exercise) => [exercise.id, exercise.name]));

    return this.exercises.listBySession(sessionId).map((exercise) => ({
      ...exercise,
      name: names.get(exercise.exerciseId) ?? exercise.exerciseId,
      lastWeight: this.exercises.lastWeight(exercise.exerciseId),
    }));
  }

  begin(id: number): void {
    this.exercises.begin(id);
  }

  complete(id: number, weight: number | null): void {
    this.exercises.complete(id, weight);
  }

  finish(sessionId: number): void {
    this.sessions.finish(sessionId);
  }

  history(): TrainingSummary[] {
    return this.sessions
      .findAll()
      .filter((session) => session.finishedAt !== null)
      .map((session) => {
        const rows = this.exercises.listBySession(session.id);

        return {
          session,
          exercises: rows.length,
          completed: rows.filter((row) => row.completedAt !== null).length,
          volume: Math.round(
            rows.reduce((total, row) => total + (row.weight ?? 0) * row.reps * row.sets, 0),
          ),
          duration: (session.finishedAt ?? session.startedAt) - session.startedAt,
        };
      });
  }

  // Completed weights per exercise over time, oldest first, for the line charts.
  progress(): TrainingProgress[] {
    const names = new Map(this.catalog.listAll().map((exercise) => [exercise.id, exercise.name]));
    const byExercise = new Map<string, TrainingProgress>();

    for (const row of this.exercises.findAll('completed_at ASC')) {
      if (row.completedAt === null || row.weight === null) {
        continue;
      }

      const entry = byExercise.get(row.exerciseId) ?? {
        exerciseId: row.exerciseId,
        name: names.get(row.exerciseId) ?? row.exerciseId,
        points: [],
      };

      entry.points.push({
        label: new Date(row.completedAt).toLocaleDateString('es-ES', {
          day: '2-digit',
          month: '2-digit',
        }),
        value: row.weight,
      });
      byExercise.set(row.exerciseId, entry);
    }

    return [...byExercise.values()].filter((entry) => entry.points.length > 1);
  }
}
