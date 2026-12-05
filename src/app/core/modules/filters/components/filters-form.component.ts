import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  input,
  linkedSignal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DateRange, RangeDate } from '../../form/components/range-date/range-date.component';
import { Input } from '../../form/components/input/input.component';
import { Selector } from '../../form/components/selector/selector.component';
import {
  SearchSelect,
  SearchValue,
} from '../../form/components/search-select/search-select.component';
import { Toggle } from '../../form/components/toggle/toggle.component';
import { Button } from '../../form/components/button/button.component';
import { Filter, Selections, defaultSelections, filterLabel, selectionKey } from '../filters.util';

export interface FiltersData {
  filters: Filter[];
  selections: Selections;
}

// Shown by the filters modal. The modal has no return channel, so the draft is
// written into the holder it passes as data on every change.
@Component({
  selector: 'app-filters-form',
  imports: [FormsModule, RangeDate, Input, Selector, SearchSelect, Toggle, Button],
  templateUrl: './filters-form.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FiltersForm {
  readonly data = input.required<FiltersData>();

  readonly filters = computed(() => this.data().filters);
  readonly defaults = computed(() => defaultSelections(this.filters()));
  readonly draft = linkedSignal(() => this.data().selections);
  readonly searchText = computed(() => {
    const search = this.filters().find((filter) => filter.type === 'search');

    return search ? this.inputValue(search.id) : '';
  });

  constructor() {
    effect(() => {
      this.data().selections = this.draft();
    });
  }

  optionValue(filterId: string): string {
    return this.currentSelection(filterId)[0] ?? '';
  }

  inputValue(filterId: string): string {
    return this.currentSelection(filterId)[0] ?? '';
  }

  rangeValue(filterId: string): DateRange {
    const [from = '', to = ''] = this.currentSelection(filterId);

    return { from, to };
  }

  toggleValue(filterId: string): boolean {
    return this.currentSelection(filterId)[0] === 'true';
  }

  label(filter: Filter): string {
    return filterLabel(filter);
  }

  selectOption(filterId: string, value: string): void {
    const updated = value === '' ? [] : [value];

    if (selectionKey(updated) === selectionKey(this.currentSelection(filterId))) return;

    this.draft.update((previous) => ({ ...previous, [filterId]: updated }));
  }

  setInput(filterId: string, value: string): void {
    const updated = value === '' ? [] : [value];

    if (selectionKey(updated) === selectionKey(this.currentSelection(filterId))) return;

    this.draft.update((previous) => ({ ...previous, [filterId]: updated }));
  }

  setSearch(filterId: string, value: SearchValue): void {
    const search = this.filters().find((filter) => filter.type === 'search');

    this.draft.update((previous) => ({
      ...previous,
      [filterId]: [value.id],
      ...(search ? { [search.id]: value.text === '' ? [] : [value.text] } : {}),
    }));
  }

  setRange(filterId: string, range: DateRange): void {
    const updated = range.from === '' && range.to === '' ? [] : [range.from, range.to];

    if (selectionKey(updated) === selectionKey(this.currentSelection(filterId))) return;

    this.draft.update((previous) => ({ ...previous, [filterId]: updated }));
  }

  setToggle(filterId: string, value: boolean): void {
    const updated = value ? ['true'] : [];

    if (selectionKey(updated) === selectionKey(this.currentSelection(filterId))) return;

    this.draft.update((previous) => ({ ...previous, [filterId]: updated }));
  }

  clear(): void {
    this.draft.set(this.defaults());
  }

  private currentSelection(filterId: string): string[] {
    return this.draft()[filterId] ?? this.defaults()[filterId];
  }
}
