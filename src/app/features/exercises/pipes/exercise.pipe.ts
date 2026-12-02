import { Pipe, PipeTransform } from '@angular/core';
import { ExerciseType } from '@bryllim/workout-guide';
import {
  EquipmentIcons,
  EquipmentTranslations,
  ExerciseTypeIcons,
  ExerciseTypeTranslations,
} from '../constants/exercises.constant';

@Pipe({ name: 'exerciseTypeIcon' })
export class ExerciseTypeIconPipe implements PipeTransform {
  transform(exerciseType: ExerciseType): string {
    return ExerciseTypeIcons[exerciseType];
  }
}

@Pipe({ name: 'exerciseType' })
export class ExerciseTypePipe implements PipeTransform {
  transform(exerciseType: ExerciseType): string {
    return ExerciseTypeTranslations[exerciseType] ?? exerciseType;
  }
}

@Pipe({ name: 'exerciseEquipmentIcon' })
export class ExerciseEquipmentIconPipe implements PipeTransform {
  transform(equipment: string): string {
    return EquipmentIcons[equipment] ?? 'hugeWorkoutStretching';
  }
}

@Pipe({ name: 'exerciseEquipment' })
export class ExerciseEquipmentPipe implements PipeTransform {
  transform(equipment: string): string {
    return EquipmentTranslations[equipment] ?? equipment;
  }
}
