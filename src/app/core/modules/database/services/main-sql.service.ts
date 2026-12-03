import { Injectable } from '@angular/core';
import { Database } from 'sql.js';
import { MAIN_SCHEMA, PLAN_EXERCISES_SETS_MIGRATION } from '../../../../features/plans/schema';
import { PROFILE_SCHEMA, PROFILE_SEED } from '../../../../features/profile/schema';
import { TRAINING_SCHEMA } from '../../../../features/training/schema';
import { SqlDatabase } from './sql-database';

@Injectable({ providedIn: 'root' })
export class MainSqlService extends SqlDatabase {
  protected override readonly dbKey = 'gym_main';
  protected override readonly schema = `${MAIN_SCHEMA}\n${PROFILE_SCHEMA}\n${TRAINING_SCHEMA}`;
  protected override readonly seed = PROFILE_SEED;

  protected override migrate(db: Database): void {
    const columns = db.exec('PRAGMA table_info(plan_exercises)')[0]?.values ?? [];

    if (!columns.some((column) => column[1] === 'sets')) {
      db.run(PLAN_EXERCISES_SETS_MIGRATION);
    }

    // One-time fill for sessions recorded before per-set weights existed.
    const [setCount] = db.exec('SELECT COUNT(*) FROM training_sets')[0]?.values[0] ?? [0];

    if (Number(setCount) === 0) {
      db.run(`
        WITH RECURSIVE seq(n) AS (
          SELECT 0
          UNION ALL
          SELECT n + 1 FROM seq WHERE n < (SELECT COALESCE(MAX(sets), 0) FROM training_exercises)
        )
        INSERT INTO training_sets (training_exercise_id, set_index, weight, completed_at)
        SELECT e.id, seq.n, e.weight, e.completed_at
        FROM training_exercises e
        JOIN seq ON seq.n < e.sets;
      `);
    }

    // Keeps existing plans pointing at the renamed catalog exercises.
    db.run('UPDATE plan_exercises SET exercise_id = ? WHERE exercise_id = ?;', [
      'cable-fly',
      'high-cable-fly',
    ]);
    db.run('UPDATE training_exercises SET exercise_id = ? WHERE exercise_id = ?;', [
      'cable-fly',
      'high-cable-fly',
    ]);
  }
}
