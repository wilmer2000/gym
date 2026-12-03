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

// One set of a session exercise; weight stays null until that set is done.
export interface TrainingSet {
  id: number;
  trainingExerciseId: number;
  setIndex: number;
  weight: number | null;
  completedAt: number | null;
}

export interface TrainingSetRow extends TrainingSet {
  lastWeight: number | null;
}

// What the training screen renders: the row plus the catalog name and its sets.
export interface TrainingExerciseRow extends TrainingExercise {
  name: string;
  setRows: TrainingSetRow[];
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
