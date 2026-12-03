// Training log lives in gym_main: it is user data, so backup, reset and the
// config UI already cover it. plan_id has no FK on purpose: deleting or editing
// a plan must not rewrite what already happened.
export const TRAINING_SCHEMA = `
CREATE TABLE IF NOT EXISTS training_sessions (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  plan_id      INTEGER NOT NULL,
  plan_name    TEXT    NOT NULL,
  started_at   INTEGER NOT NULL,
  finished_at  INTEGER,
  body_weight  REAL,
  notes        TEXT
);

CREATE INDEX IF NOT EXISTS idx_training_sessions_started ON training_sessions(started_at DESC);

CREATE TABLE IF NOT EXISTS training_exercises (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  session_id   INTEGER NOT NULL,
  exercise_id  TEXT    NOT NULL,
  reps         INTEGER NOT NULL CHECK (reps > 0),
  sets         INTEGER NOT NULL CHECK (sets > 0),
  sort_order   INTEGER NOT NULL DEFAULT 0,
  weight       REAL             CHECK (weight IS NULL OR weight >= 0),
  started_at   INTEGER,
  completed_at INTEGER,
  FOREIGN KEY (session_id) REFERENCES training_sessions(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_training_exercises_session ON training_exercises(session_id, sort_order);
CREATE INDEX IF NOT EXISTS idx_training_exercises_exercise ON training_exercises(exercise_id, completed_at DESC);

CREATE TABLE IF NOT EXISTS training_sets (
  id                   INTEGER PRIMARY KEY AUTOINCREMENT,
  training_exercise_id INTEGER NOT NULL,
  set_index            INTEGER NOT NULL CHECK (set_index >= 0),
  weight               REAL             CHECK (weight IS NULL OR weight >= 0),
  completed_at         INTEGER,
  FOREIGN KEY (training_exercise_id) REFERENCES training_exercises(id) ON DELETE CASCADE,
  UNIQUE (training_exercise_id, set_index)
);

CREATE INDEX IF NOT EXISTS idx_training_sets_exercise ON training_sets(training_exercise_id, set_index);
`;
