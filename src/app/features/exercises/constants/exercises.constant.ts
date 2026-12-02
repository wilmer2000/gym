import { ExerciseType, getAssetUrl } from '@bryllim/workout-guide';
import { Option } from '../../../core/modules/form/interfaces/option';

// Values are the strings the library uses in `primaryMuscle` / `equipment`.
export const MuscleTranslations: Record<string, string> = {
  Adductors: 'Aductores',
  Back: 'Espalda',
  Biceps: 'Bíceps',
  Calves: 'Gemelos',
  Chest: 'Pecho',
  Core: 'Zona Media',
  Forearms: 'Antebrazos',
  Glutes: 'Glúteos',
  Hamstrings: 'Isquios',
  Hips: 'Caderas',
  Lats: 'Dorsales',
  Legs: 'Piernas',
  'Lower Back': 'Lumbar',
  Mobility: 'Movilidad',
  'Posterior Chain': 'Cadena Posterior',
  Quads: 'Cuádriceps',
  'Rear Delts': 'Cabeza Posterior',
  Shoulders: 'Hombros',
  Triceps: 'Tríceps',
  'Upper Back': 'Espalda Alta',
};

export const ExerciseTypeTranslations: Record<ExerciseType, string> = {
  weight_reps: 'Peso y Reps',
  bodyweight_reps: 'Peso Corporal',
  duration: 'Por Tiempo',
  distance_duration: 'Distancia y Tiempo',
  assisted_bodyweight: 'Asistido',
};

export const ExerciseTypeIcons: Record<ExerciseType, string> = {
  weight_reps: 'hugeDumbbell03',
  bodyweight_reps: 'hugeBodyPartMuscle',
  duration: 'hugeStopWatch',
  distance_duration: 'hugeTimer02',
  assisted_bodyweight: 'hugeEquipmentChestPress',
};

export const EquipmentTranslations: Record<string, string> = {
  Barbell: 'Barra',
  Bench: 'Banco',
  Bodyweight: 'Peso Corporal',
  Box: 'Cajón',
  Cable: 'Polea',
  Cardio: 'Cardio',
  Chair: 'Silla',
  Doorway: 'Marco de puerta',
  Dumbbell: 'Mancuerna',
  Kettlebell: 'Pesa Rusa',
  Machine: 'Máquina',
  Plate: 'Disco',
  'Pull-up Bar': 'Barra de dominadas',
  'Resistance Band': 'Banda Elástica',
  'Stability Ball': 'Balón de estabilidad',
  Towel: 'Toalla',
  Wall: 'Pared',
};

export const EquipmentIcons: Record<string, string> = {
  Barbell: 'hugeEquipmentGym03',
  Dumbbell: 'hugeDumbbell02',
  Machine: 'hugeEquipmentChestPress',
  Cable: 'hugeEquipmentWeightlifting',
  Bodyweight: 'hugeBodyPartMuscle',
  Kettlebell: 'hugeKettlebell',
  'Resistance Band': 'hugeSkippingRope',
};

export const MUSCLE_OPTIONS: Option[] = Object.keys(MuscleTranslations)
  .map((id) => ({ id, label: MuscleTranslations[id] }))
  .sort((a, b) => a.label.localeCompare(b.label));

export const EXERCISE_OPTIONS: Option[] = (
  Object.keys(ExerciseTypeTranslations) as ExerciseType[]
).map((id) => ({ id, label: ExerciseTypeTranslations[id] }));

export const EQUIPMENT_OPTIONS: Option[] = Object.keys(EquipmentTranslations)
  .map((id) => ({ id, label: EquipmentTranslations[id] }))
  .sort((a, b) => a.label.localeCompare(b.label));

export function exerciseImage(id: string): string {
  return getAssetUrl(id, 1, { baseUrl: document.baseURI }) ?? '';
}
