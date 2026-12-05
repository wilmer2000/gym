import { Option } from '../form/interfaces/option';

export interface Filter {
  id: string;
  title?: string;
  options: Option[];
  type:
    | 'multi'
    | 'single'
    | 'date'
    | 'date-range'
    | 'text'
    | 'number'
    | 'password'
    | 'email'
    | 'url'
    | 'tel'
    | 'time'
    | 'search'
    | 'search-selection'
    | 'toggle';
}

export type Selections = Record<string, string[]>;

export function defaultSelections(filters: Filter[]): Selections {
  return filters.reduce((acc, filter) => {
    acc[filter.id] = normalize(filter);
    return acc;
  }, {} as Selections);
}

export function selectionKey(values: string[]): string {
  return [...values].sort().join('\u0000');
}

export function filterLabel(filter: Filter): string {
  if (filter.type === 'search') return 'Buscar';
  if (filter.type === 'search-selection') return 'Buscar en';
  return filter.title ?? '';
}

function normalize(filter: Filter): string[] {
  if (filter.type === 'multi' || filter.type === 'single' || filter.type === 'search-selection') {
    return filter.options.length ? [filter.options[0].id] : [];
  }
  if (filter.type === 'date-range') {
    const year = new Date().getFullYear();
    return [`${year}-01-01`, `${year}-12-31`];
  }
  return [];
}
