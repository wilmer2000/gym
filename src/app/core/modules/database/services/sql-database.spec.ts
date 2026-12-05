import 'fake-indexeddb/auto';
import { SqlDatabase } from './sql-database';

let sequence = 0;

class TestDatabase extends SqlDatabase {
  protected readonly dbKey = `test_db_${++sequence}`;
  protected readonly schema = `
    CREATE TABLE IF NOT EXISTS items (
      id   INTEGER PRIMARY KEY,
      name TEXT NOT NULL
    );
  `;
  protected readonly seed = `INSERT OR IGNORE INTO items (id, name) VALUES (1, 'seed');`;

  migrateCalls = 0;

  protected override migrate(): void {
    this.migrateCalls++;
  }
}

describe('SqlDatabase', () => {
  let db: TestDatabase;

  beforeEach(() => {
    db = new TestDatabase();
  });

  afterEach(async () => {
    await db.destroy();
  });

  it('throws when used before init', () => {
    expect(() => db.query('SELECT 1')).toThrow('Base de datos no inicializada');
  });

  it('initializes the schema, runs migrations and seeds', async () => {
    await db.init();

    expect(db.isReady()).toBe(true);
    expect(db.migrateCalls).toBe(1);
    expect(db.query('SELECT * FROM items')).toEqual([{ id: 1, name: 'seed' }]);
  });

  it('does nothing when initialized twice', async () => {
    await db.init();
    await db.init();

    expect(db.migrateCalls).toBe(1);
    expect(db.query('SELECT COUNT(*) AS total FROM items')).toEqual([{ total: 1 }]);
  });

  it('persists writes to IndexedDB and can read them back', async () => {
    await db.init();
    db.run('INSERT INTO items (id, name) VALUES (?, ?)', [2, 'press']);
    await db.persist();

    const stored = await db.getStoredBinary();
    expect(stored).toBeInstanceOf(Uint8Array);
    expect(new TextDecoder().decode(stored!.subarray(0, 15))).toBe('SQLite format 3');
  });

  it('commits a transaction', async () => {
    await db.init();

    const result = db.transaction(() => {
      db.run('INSERT INTO items (id, name) VALUES (?, ?)', [2, 'press']);

      return 'done';
    });
    await db.persist();

    expect(result).toBe('done');
    expect(db.query('SELECT COUNT(*) AS total FROM items')).toEqual([{ total: 2 }]);
  });

  it('rolls back a transaction that throws', async () => {
    await db.init();

    expect(() =>
      db.transaction(() => {
        db.run('INSERT INTO items (id, name) VALUES (?, ?)', [2, 'press']);
        throw new Error('boom');
      }),
    ).toThrow('boom');

    expect(db.query('SELECT COUNT(*) AS total FROM items')).toEqual([{ total: 1 }]);
  });

  it('joins nested transactions instead of opening a second one', async () => {
    await db.init();

    db.transaction(() => {
      db.run('INSERT INTO items (id, name) VALUES (?, ?)', [2, 'press']);
      db.transaction(() => db.run('INSERT INTO items (id, name) VALUES (?, ?)', [3, 'row']));
    });
    await db.persist();

    expect(db.query('SELECT COUNT(*) AS total FROM items')).toEqual([{ total: 3 }]);
  });

  it('loads a binary backup over the in-memory database', async () => {
    await db.init();
    db.run('INSERT INTO items (id, name) VALUES (?, ?)', [2, 'press']);
    await db.persist();
    const backup = db.getBinary();

    const other = new TestDatabase();

    try {
      await other.init();
      await other.load(backup);

      expect(other.isReady()).toBe(true);
      expect(other.query('SELECT name FROM items ORDER BY id')).toEqual([
        { name: 'seed' },
        { name: 'press' },
      ]);
    } finally {
      await other.destroy();
    }
  });

  it('resets to the schema and seed', async () => {
    await db.init();
    db.run('INSERT INTO items (id, name) VALUES (?, ?)', [2, 'press']);

    await db.resetDatabase();

    expect(db.query('SELECT * FROM items')).toEqual([{ id: 1, name: 'seed' }]);
  });

  it('destroys the in-memory database and the stored binary', async () => {
    await db.init();

    await db.destroy();

    expect(db.database).toBeNull();
    expect(db.isReady()).toBe(false);
    expect(await db.getStoredBinary()).toBeNull();
  });
});
