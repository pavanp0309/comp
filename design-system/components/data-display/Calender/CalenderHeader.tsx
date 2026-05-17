import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button, Heading, useLocale } from 'react-aria-components';

export function CalendarHeader() {
  const { direction } = useLocale();

  return (
    <header className="flex items-center gap-1 pb-4">
      {/* Previous */}
      <Button
        slot="previous"
        className={({ isDisabled }) =>
          `h-9 w-9 flex items-center justify-center rounded-md
           hover:bg-dim  dark:hover:bg-soft
           focus-visible:ring-2 focus-visible:ring-primary-500
           ${isDisabled ? 'opacity-30 cursor-not-allowed hover:bg-transparent' : ''}`
        }
      >
        {direction === 'rtl' ? (
          <ChevronRight aria-hidden size={18} />
        ) : (
          <ChevronLeft aria-hidden size={18} />
        )}
      </Button>

      <Heading className="flex-1 text-base font-semibold text-center text-default-900 dark:text-default-200" />

      {/* Next */}
      <Button
        slot="next"
        className={({ isDisabled }) =>
          `h-9 w-9 flex items-center justify-center rounded-md
           hover:bg-dim  dark:hover:bg-soft
           focus-visible:ring-2 focus-visible:ring-primary-500
           ${isDisabled ? 'opacity-30 cursor-not-allowed hover:bg-transparent' : ''}`
        }
      >
        {direction === 'rtl' ? (
          <ChevronLeft aria-hidden size={18} />
        ) : (
          <ChevronRight aria-hidden size={18} />
        )}
      </Button>
    </header>
  );
}
