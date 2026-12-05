import { TestBed } from '@angular/core/testing';
import { ModalService } from '../../modal/services/modal.service';
import { Filter, Selections } from '../filters.util';
import { FiltersData, FiltersForm } from './filters-form.component';
import { Filters } from './filters.component';

const FILTERS: Filter[] = [
  {
    id: 'muscle',
    title: 'Músculo',
    type: 'multi',
    options: [
      { id: 'all', label: 'Todos' },
      { id: 'biceps', label: 'Bíceps' },
    ],
  },
];

describe('Filters', () => {
  function setup() {
    const fixture = TestBed.createComponent(Filters);
    fixture.componentRef.setInput('filters', FILTERS);

    return fixture;
  }

  it('opens the filters form in the modal with its title', () => {
    setup().componentInstance.openFilters();

    const modal = TestBed.inject(ModalService).modal();
    expect(modal?.title).toBe('Filtros');
    expect(modal?.component).toBe(FiltersForm);
  });

  it('emits the accepted selections and discards them on close', () => {
    const fixture = setup();
    const modal = TestBed.inject(ModalService);
    const emitted: Selections[] = [];
    fixture.componentInstance.selectionChange.subscribe((selection) => emitted.push(selection));

    fixture.componentInstance.openFilters();
    modal.trigger('close');

    expect(emitted).toEqual([]);

    fixture.componentInstance.openFilters();
    (modal.modal()?.data as FiltersData).selections = { muscle: ['biceps'] };
    modal.trigger('ok');

    expect(emitted).toEqual([{ muscle: ['biceps'] }]);
    expect(fixture.componentInstance.selections()).toEqual({ muscle: ['biceps'] });
  });
});
