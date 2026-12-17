/**
 * flashConfig.test.ts — verify UI string → esptool.js typed-literal mapping.
 */
import { describe, it, expect } from 'vitest';
import { toEspConfig, describeUiConfig, type FlashConfigUi } from './flashConfig';
import { dropdownSizeFor, isFlashSizeValue } from './flasher';

const ALL_AUTO: FlashConfigUi = { mode: 'auto', freq: 'auto', size: 'auto' };

describe('toEspConfig', () => {
  it('auto/auto/auto → undefined, undefined, detect', () => {
    const esp = toEspConfig(ALL_AUTO);
    expect(esp.flashMode).toBeUndefined();
    expect(esp.flashFreq).toBeUndefined();
    expect(esp.flashSize).toBe('detect');
  });

  it('QIO/40m/16mb → qio, 40m, 16MB', () => {
    const esp = toEspConfig({ mode: 'QIO', freq: '40m', size: '16mb' });
    expect(esp.flashMode).toBe('qio');
    expect(esp.flashFreq).toBe('40m');
    expect(esp.flashSize).toBe('16MB');
  });

  it.each([
    ['QIO',  'qio'],
    ['QOUT', 'qout'],
    ['DIO',  'dio'],
    ['DOUT', 'dout'],
  ] as const)('mode %s → %s', (ui, esp) => {
    expect(toEspConfig({ mode: ui, freq: 'auto', size: 'auto' }).flashMode).toBe(esp);
  });

  it.each([
    ['1mb',  '1MB'],
    ['2mb',  '2MB'],
    ['4mb',  '4MB'],
    ['8mb',  '8MB'],
    ['16mb', '16MB'],
  ] as const)('size %s → %s', (ui, esp) => {
    expect(toEspConfig({ mode: 'auto', freq: 'auto', size: ui }).flashSize).toBe(esp);
  });

  it('falls back to detect on unknown size', () => {
    const esp = toEspConfig({ mode: 'auto', freq: 'auto', size: '99mb' });
    expect(esp.flashSize).toBe('detect');
  });
});

describe('describeUiConfig', () => {
  it('all-auto → mode=auto, freq=auto, size=detect', () => {
    expect(describeUiConfig(ALL_AUTO)).toBe('mode=auto, freq=auto, size=detect');
  });
  it('user-picked → explicit values', () => {
    expect(describeUiConfig({ mode: 'DIO', freq: '80m', size: '8mb' }))
      .toBe('mode=DIO, freq=80m, size=8mb');
  });
});

describe('dropdownSizeFor', () => {
  // The flash size esptool reads off the chip has to land in the dropdown,
  // because esptool writes it into the bootloader header and the ROM
  // bootloader refuses to start when the header claims more flash than the
  // chip has.
  it('maps the sizes the dropdown has entries for', () => {
    expect(dropdownSizeFor('8MB')).toBe('8mb');
    expect(dropdownSizeFor('16MB')).toBe('16mb');
    expect(dropdownSizeFor('4MB')).toBe('4mb');
    expect(dropdownSizeFor('1MB')).toBe('1mb');
    expect(dropdownSizeFor('2MB')).toBe('2mb');
  });

  it('is not case sensitive', () => {
    expect(dropdownSizeFor('8mb')).toBe('8mb');
  });

  it('returns null for a size the dropdown has no entry for', () => {
    // The dropdown stops at 16 MB, and the sub-MB sizes are not there
    // either.
    expect(dropdownSizeFor('32MB')).toBeNull();
    expect(dropdownSizeFor('64MB')).toBeNull();
    expect(dropdownSizeFor('256KB')).toBeNull();
    expect(dropdownSizeFor('512KB')).toBeNull();
  });

  it('returns null for something that is not a size at all', () => {
    expect(dropdownSizeFor('')).toBeNull();
    expect(dropdownSizeFor('unknown')).toBeNull();
    expect(dropdownSizeFor('16 MB')).toBeNull();
  });
});

describe('isFlashSizeValue', () => {
  // The size read off the chip is handed straight back to esptool, so it
  // has to be one esptool accepts — a free-form string would not type
  // check and would be rejected at run time.
  it('accepts the sizes esptool understands', () => {
    expect(isFlashSizeValue('8MB')).toBe(true);
    expect(isFlashSizeValue('16MB')).toBe(true);
    expect(isFlashSizeValue('4MB')).toBe(true);
    expect(isFlashSizeValue('256KB')).toBe(true);
    expect(isFlashSizeValue('keep')).toBe(true);
    expect(isFlashSizeValue('detect')).toBe(true);
  });

  it('rejects anything else', () => {
    expect(isFlashSizeValue('8 MB')).toBe(false);
    expect(isFlashSizeValue('')).toBe(false);
    expect(isFlashSizeValue('unknown')).toBe(false);
  });

  it('ignores surrounding whitespace', () => {
    expect(isFlashSizeValue('  8MB  ')).toBe(true);
  });
});
