import {
  ChangeDetectionStrategy,
  Component,
  computed,
  forwardRef,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { ControlValueAccessor, FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';
import { Input } from '../../../../core/modules/form/components/input/input.component';
import { Exercise } from '@bryllim/workout-guide';
import {
  EQUIPMENT_OPTIONS,
  EXERCISE_OPTIONS,
  ExerciseTypeTranslations,
  MUSCLE_OPTIONS,
  MuscleTranslations,
  exerciseImage,
} from '../../constants/exercises.constant';
import { ExercisesService } from '../../services/exercises.service';
import { NgOptimizedImage } from '@angular/common';
import {
  Filter,
  Filters,
  Selections,
} from '../../../../core/modules/filters/components/filters.component';

@Component({
  selector: 'app-exercise-selector',
  imports: [Input, FormsModule, NgOptimizedImage, Filters],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ExerciseSelector),
      multi: true,
    },
  ],
  templateUrl: './exercise-selector.component.html',
  styles: `
    :host {
      display: block;
      width: 100%;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExerciseSelector implements ControlValueAccessor {
  private readonly catalog = inject(ExercisesService);

  search = signal('');
  multiple = input(false);
  readonly = input(false);
  selectionChange = output<string[]>();

  readonly filters: Filter[] = [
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
      id: 'muscle',
      title: 'Músculo',
      type: 'single',
      options: [{ id: '', label: 'Todos' }, ...MUSCLE_OPTIONS],
    },
  ];
  readonly selections = signal<Selections>({});

  exercises = computed(() => {
    const type = this.selectionValue('exerciseType');
    const equipment = this.selectionValue('equipment');
    const muscle = this.selectionValue('muscle');

    return this.catalog
      .search(this.search(), {
        exerciseType: (type as Exercise['exerciseType']) || undefined,
        equipment: equipment || undefined,
        primaryMuscle: muscle || undefined,
      })
      .filter((exercise) => !this.readonly() || this.selection().includes(exercise.id))
      .sort(
        (a, b) =>
          (MuscleTranslations[a.primaryMuscle] ?? a.primaryMuscle).localeCompare(
            MuscleTranslations[b.primaryMuscle] ?? b.primaryMuscle,
          ) || a.name.localeCompare(b.name),
      );
  });

  // The form drives the value through the CVA; selectionChange stays for direct bindings.
  protected readonly selection = signal<string[]>([]);
  protected readonly disabled = signal(false);
  protected onTouched: () => void = () => {};
  private onChange: (value: string[]) => void = () => {};

  writeValue(value: string[] | null): void {
    this.selection.set(value ?? []);
  }

  registerOnChange(fn: (value: string[]) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled.set(isDisabled);
  }

  isSelected(id: string): boolean {
    return this.selection().includes(id);
  }

  toggle(exercise: Exercise): void {
    if (this.disabled() || this.readonly()) {
      return;
    }

    const selected = this.selection();

    if (!this.multiple()) {
      this.update(selected.includes(exercise.id) ? [] : [exercise.id]);

      return;
    }

    this.update(
      selected.includes(exercise.id)
        ? selected.filter((id) => id !== exercise.id)
        : [...selected, exercise.id],
    );
  }

  muscle(exercise: Exercise): string {
    return MuscleTranslations[exercise.primaryMuscle] ?? exercise.primaryMuscle;
  }

  type(exercise: Exercise): string {
    return ExerciseTypeTranslations[exercise.exerciseType] ?? exercise.exerciseType;
  }

  image(exercise: Exercise): string {
    return exerciseImage(exercise.id);
  }

  private selectionValue(id: string): string {
    return this.selections()[id]?.[0] ?? '';
  }

  private update(ids: string[]): void {
    this.selection.set(ids);
    this.selectionChange.emit(ids);
    this.onChange(ids);
    this.onTouched();
  }
}
