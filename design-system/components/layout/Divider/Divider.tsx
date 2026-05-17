import clsx from 'clsx';

export interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  className?: string;
}

/**
 * Divider — semantic separator element. Accessible via role="separator".
 */
export function Divider({ orientation = 'horizontal', className }: DividerProps) {
  if (orientation === 'vertical') {
    return (
      <div
        aria-hidden="true"
        className={clsx(
          'shrink-0 w-px self-stretch bg-[var(--color-border,theme(colors.gray.200))]',
          className
        )}
      />
    );
  }

  return (
    <hr
      className={clsx(
        'shrink-0 h-px w-full border-0 bg-[var(--color-border,theme(colors.gray.200))]',
        className
      )}
    />
  );
}
