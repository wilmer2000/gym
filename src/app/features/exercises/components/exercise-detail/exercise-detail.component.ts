import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Exercise } from '@bryllim/workout-guide';
import { Container } from '../../../../core/components/container/container.component';
import {
  EquipmentTranslations,
  ExerciseTypeTranslations,
  MuscleTranslations,
  exerciseImage,
} from '../../constants/exercises.constant';
import { EXERCISE_INSTRUCTIONS } from '../../constants/exercise-instructions.constant';
import { ExercisesService } from '../../services/exercises.service';
import { Button } from '../../../../core/modules/form/components/button/button.component';
import { Badge } from '../../../../shared/components/badge/badge.component';
import {
  ExerciseEquipmentIconPipe,
  ExerciseEquipmentPipe,
  ExerciseTypeIconPipe,
  ExerciseTypePipe,
} from '../../pipes/exercise.pipe';

@Component({
  selector: 'app-exercise-detail',
  imports: [
    Container,
    RouterLink,
    Button,
    Badge,
    ExerciseTypeIconPipe,
    ExerciseTypePipe,
    ExerciseEquipmentIconPipe,
    ExerciseEquipmentPipe,
  ],
  templateUrl: './exercise-detail.component.html',
  styles: `
    :host {
      display: block;
      width: 100%;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExerciseDetailPage {
  private readonly catalog = inject(ExercisesService);
  private readonly route = inject(ActivatedRoute);
  private readonly document = inject(DOCUMENT);

  readonly exercise: Exercise | null =
    this.catalog.find(this.route.snapshot.paramMap.get('id') ?? '') ?? null;

  readonly instructions = this.exercise ? EXERCISE_INSTRUCTIONS[this.exercise.slug] : undefined;

  type(exercise: Exercise): string {
    return ExerciseTypeTranslations[exercise.exerciseType] ?? exercise.exerciseType;
  }

  muscle(muscle: string): string {
    return MuscleTranslations[muscle] ?? muscle;
  }

  equipment(exercise: Exercise): string {
    return EquipmentTranslations[exercise.equipment] ?? exercise.equipment;
  }

  image(exercise: Exercise): string {
    return exerciseImage(exercise.id, this.document);
  }
}
