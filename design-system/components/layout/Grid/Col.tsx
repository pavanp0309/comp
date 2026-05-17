import clsx from 'clsx';
import type { ElementType, ReactNode } from 'react';
import type { Breakpoint, ColOffset, ColSpan, ResponsiveValue } from '../types';
import { colSpanMap, colStartMap, resolveResponsiveClasses } from '../utils/classMaps';

const orderBase: Record<number, string> = {
  1: 'order-1',
  2: 'order-2',
  3: 'order-3',
  4: 'order-4',
  5: 'order-5',
  6: 'order-6',
  7: 'order-7',
  8: 'order-8',
  9: 'order-9',
  10: 'order-10',
  11: 'order-11',
  12: 'order-12',
};
const orderSm: Record<number, string> = {
  1: 'sm:order-1',
  2: 'sm:order-2',
  3: 'sm:order-3',
  4: 'sm:order-4',
  5: 'sm:order-5',
  6: 'sm:order-6',
  7: 'sm:order-7',
  8: 'sm:order-8',
  9: 'sm:order-9',
  10: 'sm:order-10',
  11: 'sm:order-11',
  12: 'sm:order-12',
};
const orderMd: Record<number, string> = {
  1: 'md:order-1',
  2: 'md:order-2',
  3: 'md:order-3',
  4: 'md:order-4',
  5: 'md:order-5',
  6: 'md:order-6',
  7: 'md:order-7',
  8: 'md:order-8',
  9: 'md:order-9',
  10: 'md:order-10',
  11: 'md:order-11',
  12: 'md:order-12',
};
const orderLg: Record<number, string> = {
  1: 'lg:order-1',
  2: 'lg:order-2',
  3: 'lg:order-3',
  4: 'lg:order-4',
  5: 'lg:order-5',
  6: 'lg:order-6',
  7: 'lg:order-7',
  8: 'lg:order-8',
  9: 'lg:order-9',
  10: 'lg:order-10',
  11: 'lg:order-11',
  12: 'lg:order-12',
};
const orderXl: Record<number, string> = {
  1: 'xl:order-1',
  2: 'xl:order-2',
  3: 'xl:order-3',
  4: 'xl:order-4',
  5: 'xl:order-5',
  6: 'xl:order-6',
  7: 'xl:order-7',
  8: 'xl:order-8',
  9: 'xl:order-9',
  10: 'xl:order-10',
  11: 'xl:order-11',
  12: 'xl:order-12',
};
const order2xl: Record<number, string> = {
  1: '2xl:order-1',
  2: '2xl:order-2',
  3: '2xl:order-3',
  4: '2xl:order-4',
  5: '2xl:order-5',
  6: '2xl:order-6',
  7: '2xl:order-7',
  8: '2xl:order-8',
  9: '2xl:order-9',
  10: '2xl:order-10',
  11: '2xl:order-11',
  12: '2xl:order-12',
};

const orderMap: Record<Breakpoint, Record<number, string>> = {
  base: orderBase,
  sm: orderSm,
  md: orderMd,
  lg: orderLg,
  xl: orderXl,
  '2xl': order2xl,
};

export interface ColProps {
  span?: ResponsiveValue<ColSpan>;
  offset?: ResponsiveValue<ColOffset>;
  order?: ResponsiveValue<number>;
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

export function Col({ span = 24, offset, order, as: Tag = 'div', className, children }: ColProps) {
  const spanClasses = resolveResponsiveClasses(colSpanMap, span, 24);

  // offset N → col-start-(N+1)
  const offsetClasses: string[] = [];
  if (offset !== undefined) {
    if (typeof offset === 'number') {
      const start = offset + 1;
      const cls = colStartMap.base[start];
      if (cls) offsetClasses.push(cls);
    } else {
      const responsive = offset as Partial<Record<Breakpoint, ColOffset>>;
      const BREAKPOINTS: Breakpoint[] = ['base', 'sm', 'md', 'lg', 'xl', '2xl'];
      for (const bp of BREAKPOINTS) {
        const v = responsive[bp];
        if (v !== undefined) {
          const start = v + 1;
          const cls = colStartMap[bp][start];
          if (cls) offsetClasses.push(cls);
        }
      }
    }
  }

  const orderClasses =
    order !== undefined ? resolveResponsiveClasses(orderMap, order, undefined) : [];

  return (
    <Tag className={clsx(spanClasses, offsetClasses, orderClasses, className)}>{children}</Tag>
  );
}
