import clsx from 'clsx';
import type { ElementType, ReactNode } from 'react';

type ScrollAxis = 'y' | 'x' | 'both';

const axisClassMap: Record<ScrollAxis, string> = {
  y: 'overflow-y-auto overflow-x-hidden',
  x: 'overflow-x-auto overflow-y-hidden',
  both: 'overflow-auto',
};

export interface ScrollAreaProps {
  axis?: ScrollAxis;
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

export function ScrollArea({ axis = 'y', as: Tag = 'div', className, children }: ScrollAreaProps) {
  return (
    <Tag className={clsx('x1-scrollbar min-h-0 min-w-0', axisClassMap[axis], className)}>
      {children}
    </Tag>
  );
}
