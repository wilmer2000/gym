import { inject, Injectable } from '@angular/core';
import { RepositoryBase } from '../../../core/modules/database/repository/repository.base';
import { MainSqlService } from '../../../core/modules/database/services/main-sql.service';
import { TrainingSession, TrainingStart } from '../interfaces/training';
import { TrainingExerciseRepository } from './training-exercise.repository';
import { TrainingSetRepository } from './training-set.repository';

@Injectable({ providedIn: 'root' })
export class TrainingSessionRepository extends RepositoryBase<TrainingSession> {
  protected override readonly sqlite = inject(MainSqlService);

  private readonly exercises = inject(TrainingExerciseRepository);
  private readonly sets = inject(TrainingSetRepository);

  protected override table = 'training_sessions';
  protected override idColumn = 'id';
  protected override defaultOrder = 'started_at DESC';

  protected override toRow(entity: TrainingSession): Record<string, unknown> {
    return {
      id: entity.id,
      plan_id: entity.planId,
      plan_name: entity.planName,
      started_at: entity.startedAt,
      finished_at: entity.finishedAt,
      body_weight: entity.bodyWeight,
      notes: entity.notes,
    };
  }

  protected override fromRow(row: Record<string, any>): TrainingSession {
    return {
      id: Number(row['id']),
      planId: Number(row['plan_id']),
      planName: String(row['plan_name']),
      startedAt: Number(row['started_at']),
      finishedAt: row['finished_at'] == null ? null : Number(row['finished_at']),
      bodyWeight: row['body_weight'] == null ? null : Number(row['body_weight']),
      notes: row['notes'] ?? null,
    };
  }

  findActive(): TrainingSession | null {
    return (
      this.queryRaw(
        `SELECT * FROM ${this.table} WHERE finished_at IS NULL ORDER BY ${this.defaultOrder} LIMIT 1;`,
      )[0] ?? null
    );
  }

  // Session and its exercise snapshot are inserted in one transaction, so a
  // session never exists without the exercises it was started from.
  start(input: TrainingStart): number {
    return this.sqlite.transaction(() => {
      this.sqlite.run(
        `INSERT INTO ${this.table} (plan_id, plan_name, started_at, finished_at, body_weight, notes)
           VALUES (?, ?, ?, NULL, ?, NULL);`,
        [input.planId, input.planName, Date.now(), input.bodyWeight],
      );

      const id = Number(
        this.sqlite.query<{ id: number }>('SELECT last_insert_rowid() AS id')[0]?.id ?? 0,
      );

      const exerciseIds = this.exercises.createAll(id, input.exercises);

      exerciseIds.forEach((exerciseId, index) =>
        this.sets.createAll(exerciseId, input.exercises[index].sets),
      );

      return id;
    });
  }

  finish(id: number): void {
    this.sqlite.run(`UPDATE ${this.table} SET finished_at = ? WHERE id = ?;`, [Date.now(), id]);
  }
}
