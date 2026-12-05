import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';
import { Badge } from '../../../../shared/components/badge/badge.component';
import { Button } from '../../form/components/button/button.component';
import { ModalService } from '../../modal/services/modal.service';
import { Filter, Selections, defaultSelections, filterLabel, selectionKey } from '../filters.util';
import { FiltersData, FiltersForm } from './filters-form.component';

export type { Filter, Selections } from '../filters.util';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-filters',
  imports: [Button, Badge],
  templateUrl: './filters.component.html',
  styles: `
    :host {
      display: block;
    }
  `,
})
export class Filters {
  private readonly modal = inject(ModalService);
  private readonly destroyRef = inject(DestroyRef);

  filters = input<Filter[]>([]);
  selections = signal<Selections>({});
  readonly selectionChange = output<Selections>();

  private readonly defaults = computed(() => defaultSelections(this.filters()));

  badges = computed(() =>
    this.filters().flatMap((filter) => {
      const value = this.currentSelection(filter.id);

      if (
        selectionKey(value.filter(Boolean)) ===
        selectionKey(this.defaults()[filter.id].filter(Boolean))
      ) {
        return [];
      }

      const text =
        filter.type === 'toggle'
          ? ''
          : value
              .map((id) => filter.options.find((option) => option.id === id)?.label ?? id)
              .join(', ');

      return [
        { id: filter.id, label: text ? `${filterLabel(filter)}: ${text}` : filterLabel(filter) },
      ];
    }),
  );

  openFilters(): void {
    const data: FiltersData = { filters: this.filters(), selections: this.selections() };
    const modalId = this.modal.open({
      title: 'Filtros',
      component: FiltersForm,
      data,
      okLabel: 'Aceptar',
      closeLabel: 'Cancelar',
    });

    this.modal.action$
      .pipe(
        filter((event) => event.id === modalId && event.action === 'ok'),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => {
        this.selections.set(data.selections);
        this.emit();
      });
  }

  private emit(): void {
    this.selectionChange.emit(
      this.filters().reduce((acc, filter) => {
        acc[filter.id] = this.currentSelection(filter.id);
        return acc;
      }, {} as Selections),
    );
  }

  private currentSelection(filterId: string): string[] {
    return this.selections()[filterId] ?? this.defaults()[filterId];
  }
}
