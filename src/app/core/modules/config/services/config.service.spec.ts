import { TestBed } from '@angular/core/testing';
import { MainSqlService } from '../../database/services/main-sql.service';
import { ConfigService } from './config.service';

const SQLITE_HEADER = new TextEncoder().encode('SQLite format 3\0');

describe('ConfigService', () => {
  let main: {
    getStoredBinary: ReturnType<typeof vi.fn>;
    getBinary: ReturnType<typeof vi.fn>;
    load: ReturnType<typeof vi.fn>;
    resetDatabase: ReturnType<typeof vi.fn>;
  };
  let service: ConfigService;

  beforeEach(() => {
    main = {
      getStoredBinary: vi.fn().mockResolvedValue(null),
      getBinary: vi.fn().mockReturnValue(new Uint8Array([1, 2, 3])),
      load: vi.fn().mockResolvedValue(undefined),
      resetDatabase: vi.fn().mockResolvedValue(undefined),
    };

    TestBed.configureTestingModule({
      providers: [{ provide: MainSqlService, useValue: main }],
    });

    service = TestBed.inject(ConfigService);
  });

  it('starts with no usage', () => {
    expect(service.usedBytes()).toBe(0);
    expect(service.usagePercent()).toBe(0);
  });

  it('reads the persisted size and computes the usage percentage', async () => {
    main.getStoredBinary.mockResolvedValue(new Uint8Array(ConfigService.MAX_DB_BYTES / 4));

    await service.refreshUsage();

    expect(service.usedBytes()).toBe(ConfigService.MAX_DB_BYTES / 4);
    expect(service.usagePercent()).toBe(25);
  });

  it('treats a missing persisted binary as zero usage', async () => {
    await service.refreshUsage();

    expect(service.usedBytes()).toBe(0);
  });

  it('caps the usage percentage at 100', async () => {
    main.getStoredBinary.mockResolvedValue(new Uint8Array(ConfigService.MAX_DB_BYTES * 2));

    await service.refreshUsage();

    expect(service.usagePercent()).toBe(100);
  });

  it('creates an object URL from the in-memory binary', () => {
    const createObjectURL = vi.fn(() => 'blob:backup');
    (URL as unknown as { createObjectURL: typeof createObjectURL }).createObjectURL =
      createObjectURL;

    expect(service.createBackupUrl()).toBe('blob:backup');
    expect(createObjectURL).toHaveBeenCalledWith(expect.any(Blob));
  });

  it('rejects a file that is not a SQLite database', async () => {
    await expect(service.importBackup(new TextEncoder().encode('not a database'))).rejects.toThrow(
      'The file is not a valid SQLite database',
    );
    expect(main.load).not.toHaveBeenCalled();
  });

  it('loads a valid backup and refreshes the usage', async () => {
    const buffer = new Uint8Array([...SQLITE_HEADER, 9, 9]);
    main.getStoredBinary.mockResolvedValue(new Uint8Array(64));

    await service.importBackup(buffer);

    expect(main.load).toHaveBeenCalledWith(buffer);
    expect(service.usedBytes()).toBe(64);
  });

  it('resets the database', async () => {
    await service.reset();

    expect(main.resetDatabase).toHaveBeenCalledTimes(1);
  });
});
