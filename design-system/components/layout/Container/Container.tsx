import clsx from 'clsx';
import type { ElementType, ReactNode } from 'react';
import type { SpacingToken } from '../types';

const sizeMap = {
  sm: 'max-w-screen-sm',
  md: 'max-w-screen-md',
  lg: 'max-w-screen-lg',
  xl: 'max-w-screen-xl',
  '2xl': 'max-w-screen-2xl',
  full: 'max-w-full',
} as const;

const pxMap: Record<SpacingToken, string> = {
  0: 'px-0',
  1: 'px-1',
  2: 'px-2',
  3: 'px-3',
  4: 'px-4',
  5: 'px-5',
  6: 'px-6',
  7: 'px-7',
  8: 'px-8',
  10: 'px-10',
  12: 'px-12',
  14: 'px-14',
  16: 'px-16',
  20: 'px-20',
  24: 'px-24',
};

const pyMap: Record<SpacingToken, string> = {
  0: 'py-0',
  1: 'py-1',
  2: 'py-2',
  3: 'py-3',
  4: 'py-4',
  5: 'py-5',
  6: 'py-6',
  7: 'py-7',
  8: 'py-8',
  10: 'py-10',
  12: 'py-12',
  14: 'py-14',
  16: 'py-16',
  20: 'py-20',
  24: 'py-24',
};

export interface ContainerProps {
  size?: keyof typeof sizeMap;
  center?: boolean;
  fluid?: boolean;
  px?: SpacingToken;
  py?: SpacingToken;
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

export function Container({
  size = 'xl',
  center = true,
  fluid = false,
  px,
  py,
  as: Tag = 'div',
  className,
  children,
}: ContainerProps) {
  return (
    <Tag
      className={clsx(
        'w-full',
        !fluid && sizeMap[size],
        center && 'mx-auto',
        px !== undefined && pxMap[px],
        py !== undefined && pyMap[py],
        className
      )}
    >
      {children}
    </Tag>
  );
}
