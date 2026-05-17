import type { ReactNode } from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';

interface Props {
  children: ReactNode;
  isOpen?: boolean;
}

export function AccordionPanel({ children, isOpen }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<string>('0px');

  const updateHeight = useCallback(() => {
    if (panelRef.current) {
      setHeight(isOpen ? `${panelRef.current.scrollHeight}px` : '0px');
    }
  }, [isOpen]);

  useEffect(() => {
    updateHeight();
  }, [updateHeight]);

  useEffect(() => {
    if (!isOpen) return;

    window.addEventListener('resize', updateHeight);
    return () => {
      window.removeEventListener('resize', updateHeight);
    };
  }, [isOpen, updateHeight]);

  return (
    <div
      ref={panelRef}
      style={{ height }}
      className="overflow-hidden px-5 py-4 text-sm text-default duration-300 ease-in-out"
    >
      {children}
    </div>
  );
}
