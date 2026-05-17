import type { ReactNode } from 'react';
import { Switch as AriaSwitch, type SwitchProps as AriaSwitchProps } from 'react-aria-components';
import { cn } from '@/utils';

export interface SwitchProps
  extends Omit<AriaSwitchProps, 'className' | 'children' | 'onChange' | 'isSelected'> {
  className?: string;
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: ReactNode;
}

export function Switch({
  className,
  checked,
  onCheckedChange,
  label = 'Toggle',
  ...props
}: SwitchProps) {
  return (
    <AriaSwitch
      isSelected={checked}
      onChange={onCheckedChange}
      className={cn(
        'group inline-flex cursor-pointer items-center gap-2',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    >
      <div className="relative h-6 w-11 rounded-full bg-muted transition-colors group-data-[selected]:bg-primary">
        <span className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-background shadow transition-transform group-data-[selected]:translate-x-5" />
      </div>
      <span className="text-sm text-default">{label}</span>
    </AriaSwitch>
  );
}
