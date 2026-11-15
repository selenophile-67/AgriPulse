import { describe, expect, it } from 'vitest';
import { irrigationPumpState, greenhouseFanState } from '@/lib/agriculture';

describe('Simulated climate controls', () => {
  it('starts irrigation below 30 percent', () => {
    expect(irrigationPumpState(29, 30, 65, false)).toBe(true);
    expect(irrigationPumpState(30, 30, 65, false)).toBe(false);
  });
  it('stops at the configured maximum and preserves state between thresholds', () => {
    expect(irrigationPumpState(65, 30, 65, true)).toBe(false);
    expect(irrigationPumpState(42, 30, 65, true)).toBe(true);
    expect(irrigationPumpState(42, 30, 65, false)).toBe(false);
  });
  it('runs greenhouse ventilation only above the configured temperature', () => {
    expect(greenhouseFanState(28, 27)).toBe(true);
    expect(greenhouseFanState(27, 27)).toBe(false);
  });
});