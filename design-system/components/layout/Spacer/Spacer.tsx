import clsx from 'clsx';
import type { SpacingToken } from '../types';

const widthMap: Record<SpacingToken, string> = {
  0: 'w-0',
  1: 'w-1',
  2: 'w-2',
  3: 'w-3',
  4: 'w-4',
  5: 'w-5',
  6: 'w-6',
  7: 'w-7',
  8: 'w-8',
  10: 'w-10',
  12: 'w-12',
  14: 'w-14',
  16: 'w-16',
  20: 'w-20',
  24: 'w-24',
};

const heightMap: Record<SpacingToken, string> = {
  0: 'h-0',
  1: 'h-1',
  2: 'h-2',
  3: 'h-3',
  4: 'h-4',
  5: 'h-5',
  6: 'h-6',
  7: 'h-7',
  8: 'h-8',
  10: 'h-10',
  12: 'h-12',
  14: 'h-14',
  16: 'h-16',
  20: 'h-20',
  24: 'h-24',
};

export interface SpacerProps {
  size?: SpacingToken;
  axis?: 'horizontal' | 'vertical';
}

/**
 * Spacer — fills available space in a flex container (flex-1),
 * or renders a fixed-size gap when `size` is provided.
 */
export function Spacer({ size, axis = 'horizontal' }: SpacerProps) {
  if (size === undefined) {
    return <div aria-hidden className="flex-1" />;
  }

  return (
    <div
      aria-hidden
      className={clsx(axis === 'horizontal' ? widthMap[size] : heightMap[size], 'shrink-0')}
    />
  );
}
