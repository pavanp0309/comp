import { describe, expect, it } from 'vitest';
import { coerceValue } from './coerceValue';

describe('coerceValue', () => {
  // ── Null / empty handling ─────────────────────────────────────────────────────

  it('returns null for empty string', () => {
    expect(coerceValue('', 'text')).toBeNull();
    expect(coerceValue('', 'number')).toBeNull();
    expect(coerceValue('', 'email')).toBeNull();
  });

  it('treats "0" as a valid number value (not null)', () => {
    expect(coerceValue('0', 'number')).toBe(0);
  });

  // ── Number editor ─────────────────────────────────────────────────────────────

  it('parses valid integer and decimal strings', () => {
    expect(coerceValue('42', 'number')).toBe(42);
    expect(coerceValue('3.14', 'number')).toBe(3.14);
    expect(coerceValue('-7', 'number')).toBe(-7);
  });

  it('returns null for non-numeric strings', () => {
    expect(coerceValue('abc', 'number')).toBeNull();
    expect(coerceValue('px12', 'number')).toBeNull();
  });

  // ── Date / datetime-local editors ─────────────────────────────────────────────

  it('returns the raw string for date editors', () => {
    expect(coerceValue('2024-01-15', 'date')).toBe('2024-01-15');
    expect(coerceValue('2024-01-15T09:00', 'datetime-local')).toBe('2024-01-15T09:00');
  });

  // ── Text-like editors — trims whitespace ──────────────────────────────────────

  it('trims whitespace for text', () => {
    expect(coerceValue('  hello  ', 'text')).toBe('hello');
  });

  it('trims whitespace for email', () => {
    expect(coerceValue('  user@example.com  ', 'email')).toBe('user@example.com');
  });

  it('trims whitespace for url', () => {
    expect(coerceValue('  https://example.com  ', 'url')).toBe('https://example.com');
  });

  it('trims whitespace for tel', () => {
    expect(coerceValue('  +1 555 0100  ', 'tel')).toBe('+1 555 0100');
  });

  it('trims whitespace for textarea', () => {
    expect(coerceValue('  multi line  ', 'textarea')).toBe('multi line');
  });

  // ── Select editor ─────────────────────────────────────────────────────────────

  it('returns select value as-is (no trimming)', () => {
    expect(coerceValue('available', 'select')).toBe('available');
    expect(coerceValue('on-hold', 'select')).toBe('on-hold');
  });

  // ── Unknown editor type ───────────────────────────────────────────────────────

  it('falls through to raw string for unknown editor types', () => {
    expect(coerceValue('raw-value', 'unknown' as never)).toBe('raw-value');
  });
});
