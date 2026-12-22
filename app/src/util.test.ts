import { describe, expect, it } from 'vitest';
import { minspeed, maxspeed } from './util';

describe('speed bucket boundaries', () => {
  const buckets = [10, 20, 30, 40];
  it('retains the lower and upper boundaries for the legacy map', () => {
    expect([minspeed(0, buckets), maxspeed(0, buckets)]).toEqual([0, 10]);
    expect([minspeed(2, buckets), maxspeed(2, buckets)]).toEqual([20, 30]);
    expect([minspeed(4, buckets), maxspeed(4, buckets)]).toEqual([40, 100]);
  });
});
