export interface TrainingSession {
  id: number;
  planId: number;
  planName: string;
  startedAt: number;
  finishedAt: number | null;
  bodyWeight: number | null;
  notes: string | null;
}

// One exercise of the session, copied from the plan when it started.
export interface TrainingExercise {
  id: number;
  sessionId: number;
  exerciseId: string;
  reps: number;
  sets: number;
  sortOrder: number;
  weight: number | null;
  startedAt: number | null;
  completedAt: number | null;
}

// What the training screen renders: the row plus the catalog name and the
// weight used the last time this exercise was completed.
export interface TrainingExerciseRow extends TrainingExercise {
  name: string;
  lastWeight: number | null;
}

export interface TrainingSummary {
  session: TrainingSession;
  exercises: number;
  completed: number;
  volume: number;
  duration: number;
}

export interface TrainingPreviewExercise {
  exerciseId: string;
  name: string;
  sets: number;
  reps: number;
}

export interface TrainingPreview {
  planId: number;
  planName: string;
  exercises: TrainingPreviewExercise[];
}

// The plan rows copied into a new session.
export interface TrainingStart {
  planId: number;
  planName: string;
  bodyWeight: number | null;
  exercises: { exerciseId: string; reps: number; sets: number }[];
}
