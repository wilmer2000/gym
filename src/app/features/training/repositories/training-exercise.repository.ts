import { inject, Injectable } from '@angular/core';
import { RepositoryBase } from '../../../core/modules/database/repository/repository.base';
import { MainSqlService } from '../../../core/modules/database/services/main-sql.service';
import { TrainingExercise } from '../interfaces/training';

@Injectable({ providedIn: 'root' })
export class TrainingExerciseRepository extends RepositoryBase<TrainingExercise> {
  protected override readonly sqlite = inject(MainSqlService);

  protected override table = 'training_exercises';
  protected override idColumn = 'id';
  protected override defaultOrder = 'sort_order ASC';

  protected override toRow(entity: TrainingExercise): Record<string, unknown> {
    return {
      id: entity.id,
      session_id: entity.sessionId,
      exercise_id: entity.exerciseId,
      reps: entity.reps,
      sets: entity.sets,
      sort_order: entity.sortOrder,
      weight: entity.weight,
      started_at: entity.startedAt,
      completed_at: entity.completedAt,
    };
  }

  protected override fromRow(row: Record<string, any>): TrainingExercise {
    return {
      id: Number(row['id']),
      sessionId: Number(row['session_id']),
      exerciseId: String(row['exercise_id']),
      reps: Number(row['reps']),
      sets: Number(row['sets']),
      sortOrder: Number(row['sort_order']),
      weight: row['weight'] == null ? null : Number(row['weight']),
      startedAt: row['started_at'] == null ? null : Number(row['started_at']),
      completedAt: row['completed_at'] == null ? null : Number(row['completed_at']),
    };
  }

  listBySession(sessionId: number): TrainingExercise[] {
    return this.queryRaw(
      `SELECT * FROM ${this.table} WHERE session_id = ? ORDER BY ${this.defaultOrder};`,
      [sessionId],
    );
  }

  // The array index becomes the sort_order of the session snapshot.
  createAll(
    sessionId: number,
    items: { exerciseId: string; reps: number; sets: number }[],
  ): number[] {
    const ids: number[] = [];

    this.sqlite.transaction(() => {
      items.forEach((item, index) => {
        this.sqlite.run(
          `INSERT INTO ${this.table} (session_id, exercise_id, reps, sets, sort_order)
             VALUES (?, ?, ?, ?, ?);`,
          [sessionId, item.exerciseId, item.reps, item.sets, index],
        );

        const [row] = this.sqlite.query<{ id: number }>('SELECT last_insert_rowid() AS id');

        ids.push(Number(row?.id ?? 0));
      });
    });

    return ids;
  }

  complete(id: number): void {
    const now = Date.now();

    this.sqlite.run(
      `UPDATE ${this.table}
         SET started_at = COALESCE(started_at, ?), completed_at = ?
         WHERE id = ?;`,
      [now, now, id],
    );
  }
}
