import { describe, expect, it } from 'vitest';

import { GZTICK_MAGIC, GZTICK_VERSION, GZTICK_SECTION, GZTICK_PATCH } from '../src/index';

describe('GZTICK constants', () => {
  it('uses GZTK magic', () => {
    const bytes = new Uint8Array(new Uint32Array([GZTICK_MAGIC]).buffer);
    expect(String.fromCharCode(bytes[0]!, bytes[1]!, bytes[2]!, bytes[3]!)).toBe('GZTK');
  });

  it('starts at version 0', () => {
    expect(GZTICK_VERSION).toBe(0);
  });

  it('defines core sections', () => {
    expect(GZTICK_SECTION.THINGS).toBe(4);
    expect(GZTICK_SECTION.SECTOR_DYNAMICS).toBe(2);
  });

  it('defines patch types for renderer bridge', () => {
    expect(GZTICK_PATCH.THING_MOVE).toBe(4);
    expect(GZTICK_PATCH.SECTOR_HEIGHT).toBe(1);
  });
});
