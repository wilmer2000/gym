import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { filter } from 'rxjs';
import { Exercise, ExerciseType } from '@bryllim/workout-guide';
import { Container } from '../../../../core/components/container/container.component';
import {
  Filter,
  Filters,
  Selections,
} from '../../../../core/modules/filters/components/filters.component';
import { Input } from '../../../../core/modules/form/components/input/input.component';
import { ModalService } from '../../../../core/modules/modal/services/modal.service';
import {
  EQUIPMENT_OPTIONS,
  EXERCISE_OPTIONS,
  MUSCLE_GROUP_OPTIONS,
  MuscleGroup,
  MuscleGroups,
  MuscleTranslations,
} from '../../constants/exercises.constant';
import { ExercisesService } from '../../services/exercises.service';
import { ExerciseDownload } from '../exercise-download/exercise-download.component';
import { ExerciseGroup, ExercisesGroup } from '../exercise-group/exercises-group.component';

@Component({
  selector: 'app-exercise-list',
  imports: [Container, Filters, Input, FormsModule, ExercisesGroup],
  templateUrl: './exercise-list.component.html',
  styles: `
    :host {
      display: block;
      width: 100%;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExerciseListPage {
  private readonly catalog = inject(ExercisesService);
  private readonly modal = inject(ModalService);
  private readonly destroyRef = inject(DestroyRef);

  readonly filters: Filter[] = [
    {
      id: 'muscleGroup',
      title: 'Grupo muscular',
      type: 'single',
      options: [{ id: '', label: 'Todos' }, ...MUSCLE_GROUP_OPTIONS],
    },
    {
      id: 'exerciseType',
      title: 'Tipo',
      type: 'single',
      options: [{ id: '', label: 'Todos' }, ...EXERCISE_OPTIONS],
    },
    {
      id: 'equipment',
      title: 'Equipo',
      type: 'single',
      options: [{ id: '', label: 'Todos' }, ...EQUIPMENT_OPTIONS],
    },
    {
      id: 'stretch',
      title: 'Estiramiento',
      type: 'toggle',
      options: [],
    },
  ];

  readonly search = signal('');
  readonly selections = signal<Selections>({});

  readonly exercises = computed(() => {
    const group = this.selection('muscleGroup') as MuscleGroup | '';
    const type = this.selection('exerciseType') as ExerciseType | '';

    return this.catalog.search(this.search(), {
      primaryMuscle: group ? MuscleGroups[group] : undefined,
      exerciseType: type || undefined,
      equipment: this.selection('equipment') || undefined,
      isStretch: this.selection('stretch') === 'true' || undefined,
    });
  });
  readonly groups = computed<ExerciseGroup[]>(() => {
    const groups = new Map<string, Exercise[]>();

    for (const exercise of this.exercises()) {
      groups.set(exercise.primaryMuscle, [...(groups.get(exercise.primaryMuscle) ?? []), exercise]);
    }

    return [...groups]
      .map(([muscle, exercises]) => ({
        muscle,
        label: MuscleTranslations[muscle] ?? muscle,
        exercises,
      }))
      .sort((a, b) => a.label.localeCompare(b.label));
  });
  readonly hasFilters = computed(
    () =>
      !!this.search().trim() ||
      ['muscleGroup', 'exerciseType', 'equipment', 'stretch'].some((id) => !!this.selection(id)),
  );

  constructor() {
    // Downloads the catalog images once, the first time the list is opened.
    if (localStorage.getItem('exercises-downloaded') === '1') {
      return;
    }

    const id = this.modal.open({
      title: 'Ejercicios',
      subtitle: 'Descargando información de ejercicios, tarda unos segundos.',
      component: ExerciseDownload,
      buttons: { closeButton: false },
      okLabel: 'Cerrar',
    });

    this.modal.closed$
      .pipe(
        filter((closed) => closed === id),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => localStorage.setItem('exercises-downloaded', '1'));
  }

  private selection(id: string): string {
    return this.selections()[id]?.[0] ?? '';
  }
}
