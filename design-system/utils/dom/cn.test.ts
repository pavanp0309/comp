/**
 * Tests for cn utility function
 */

import { describe, expect, it } from 'vitest';
import { cn } from './cn';

describe('cn utility', () => {
  it('should merge class names', () => {
    expect(cn('foo', 'bar')).toBe('foo bar');
  });

  it('should handle conditional classes', () => {
    expect(cn('foo', false && 'bar', 'baz')).toBe('foo baz');
  });

  it('should handle arrays', () => {
    expect(cn(['foo', 'bar'])).toBe('foo bar');
  });

  it('should handle objects', () => {
    expect(cn({ foo: true, bar: false })).toBe('foo');
  });

  it('should merge Tailwind classes correctly', () => {
    // Later classes should override earlier ones
    expect(cn('px-2 py-1', 'px-4')).toBe('py-1 px-4');
  });

  it('should handle empty inputs', () => {
    expect(cn()).toBe('');
    expect(cn('', null, undefined)).toBe('');
  });

  it('should handle complex combinations', () => {
    const result = cn(
      'base-class',
      'text-sm',
      ['flex', 'items-center'],
      { 'font-bold': true, 'text-red-500': false },
      undefined,
      null,
      'gap-2'
    );
    expect(result).toContain('base-class');
    expect(result).toContain('text-sm');
    expect(result).toContain('flex');
    expect(result).toContain('items-center');
    expect(result).toContain('font-bold');
    expect(result).not.toContain('text-red-500');
    expect(result).toContain('gap-2');
  });
});
