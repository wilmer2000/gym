import { inject, Injectable } from '@angular/core';
import { RepositoryBase } from '../../../core/modules/database/repository/repository.base';
import { MainSqlService } from '../../../core/modules/database/services/main-sql.service';
import { TrainingSet } from '../interfaces/training';

@Injectable({ providedIn: 'root' })
export class TrainingSetRepository extends RepositoryBase<TrainingSet> {
  protected override readonly sqlite = inject(MainSqlService);

  protected override table = 'training_sets';
  protected override idColumn = 'id';
  protected override defaultOrder = 'set_index ASC';

  protected override toRow(entity: TrainingSet): Record<string, unknown> {
    return {
      id: entity.id,
      training_exercise_id: entity.trainingExerciseId,
      set_index: entity.setIndex,
      weight: entity.weight,
      completed_at: entity.completedAt,
    };
  }

  protected override fromRow(row: Record<string, any>): TrainingSet {
    return {
      id: Number(row['id']),
      trainingExerciseId: Number(row['training_exercise_id']),
      setIndex: Number(row['set_index']),
      weight: row['weight'] == null ? null : Number(row['weight']),
      completedAt: row['completed_at'] == null ? null : Number(row['completed_at']),
    };
  }

  listBySession(sessionId: number): TrainingSet[] {
    return this.queryRaw(
      `SELECT s.* FROM ${this.table} s
         JOIN training_exercises e ON e.id = s.training_exercise_id
        WHERE e.session_id = ?
        ORDER BY e.sort_order ASC, s.${this.defaultOrder};`,
      [sessionId],
    );
  }

  createAll(trainingExerciseId: number, count: number): void {
    this.sqlite.transaction(() => {
      for (let index = 0; index < count; index++) {
        this.sqlite.run(
          `INSERT INTO ${this.table} (training_exercise_id, set_index) VALUES (?, ?);`,
          [trainingExerciseId, index],
        );
      }
    });
  }

  complete(id: number, weight: number): void {
    this.sqlite.run(`UPDATE ${this.table} SET weight = ?, completed_at = ? WHERE id = ?;`, [
      weight,
      Date.now(),
      id,
    ]);
  }

  // Weights per set index from the last finished session that trained it.
  lastWeights(exerciseId: string): Map<number, number> {
    const rows = this.sqlite.query<{ set_index: number; weight: number }>(
      `SELECT s.set_index, s.weight
         FROM ${this.table} s
         JOIN training_exercises e ON e.id = s.training_exercise_id
         JOIN training_sessions ss ON ss.id = e.session_id
        WHERE e.exercise_id = ?
          AND e.session_id = (
            SELECT e2.session_id
              FROM training_exercises e2
              JOIN training_sessions s2 ON s2.id = e2.session_id
             WHERE e2.exercise_id = ? AND s2.finished_at IS NOT NULL
             ORDER BY s2.started_at DESC LIMIT 1
          )
          AND s.weight IS NOT NULL;`,
      [exerciseId, exerciseId],
    );

    return new Map(rows.map((row) => [Number(row.set_index), Number(row.weight)]));
  }
}
