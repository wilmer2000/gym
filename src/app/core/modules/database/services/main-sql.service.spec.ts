import 'fake-indexeddb/auto';
import { MainSqlService } from './main-sql.service';

describe('MainSqlService', () => {
  let service: MainSqlService;

  beforeEach(() => {
    service = new MainSqlService();
  });

  afterEach(async () => {
    await service.destroy();
  });

  it('initializes every table of the main schema', async () => {
    await service.init();

    const tables = service.query<{ name: string }>(
      "SELECT name FROM sqlite_master WHERE type = 'table'",
    );

    expect(tables.map((table) => table.name)).toEqual(
      expect.arrayContaining([
        'plans',
        'plan_exercises',
        'plan_weekdays',
        'profile',
        'measurements',
        'training_sessions',
        'training_exercises',
        'training_sets',
      ]),
    );
  });

  it('runs the sets migration on an up-to-date database without failing', async () => {
    await service.init();

    const columns = service.query<{ name: string }>('PRAGMA table_info(plan_exercises)');

    expect(columns.map((column) => column.name)).toContain('sets');
  });

  it('seeds the single empty profile', async () => {
    await service.init();

    expect(service.query('SELECT id, name FROM profile')).toEqual([{ id: 1, name: '' }]);
  });
});
