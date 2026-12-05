import { formatClock, formatDuration } from './duration';

describe('formatDuration', () => {
  it('shows seconds below one minute', () => {
    expect(formatDuration(0)).toBe('0 s');
    expect(formatDuration(30_000)).toBe('30 s');
  });

  it('shows only minutes between one minute and one hour', () => {
    expect(formatDuration(90_000)).toBe('1 min');
    expect(formatDuration(59 * 60_000)).toBe('59 min');
  });

  it('shows hours and minutes from one hour up', () => {
    expect(formatDuration(3_600_000 + 120_000)).toBe('1 h 2 min');
    expect(formatDuration(3_600_000)).toBe('1 h 0 min');
  });

  it('clamps negative durations to zero', () => {
    expect(formatDuration(-5_000)).toBe('0 s');
  });
});

describe('formatClock', () => {
  it('pads hours, minutes and seconds to two digits', () => {
    expect(formatClock(3_723_000)).toBe('01:02:03');
    expect(formatClock(0)).toBe('00:00:00');
  });

  it('clamps negative time to zero', () => {
    expect(formatClock(-5_000)).toBe('00:00:00');
  });
});
