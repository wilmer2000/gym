import { TestBed } from '@angular/core/testing';
import { Filter, Selections } from '../filters.util';
import { FiltersData, FiltersForm } from './filters-form.component';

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

describe('FiltersForm', () => {
  function setup(selections: Selections = {}) {
    const data: FiltersData = { filters: FILTERS, selections };
    const fixture = TestBed.createComponent(FiltersForm);
    fixture.componentRef.setInput('data', data);
    fixture.detectChanges();

    return { fixture, data };
  }

  it('writes the draft into the data holder', () => {
    const { fixture, data } = setup();

    fixture.componentInstance.selectOption('muscle', 'biceps');
    fixture.detectChanges();

    expect(data.selections).toEqual({ muscle: ['biceps'] });
  });

  it('clear restores the defaults', () => {
    const { fixture, data } = setup({ muscle: ['biceps'] });

    fixture.componentInstance.clear();
    fixture.detectChanges();

    expect(data.selections).toEqual({ muscle: ['all'] });
  });
});
