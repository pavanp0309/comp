import type { LucideIcon } from 'lucide-react';
import { forwardRef } from 'react';
import { Menu, MenuItem, MenuTrigger, Popover } from 'react-aria-components';
import { Button, type ButtonProps } from '../Button';

interface PopoverOption {
  id: string;
  label: string;
  icon?: LucideIcon;
  onAction: () => void;
}

export interface PopoverButtonProps extends Partial<ButtonProps> {
  label: string;
  options: PopoverOption[];
}

export const PopoverButton = forwardRef<HTMLButtonElement, PopoverButtonProps>(
  ({ label, options, ...props }, ref) => (
    <MenuTrigger>
      <Button ref={ref} {...props}>
        {label}
      </Button>
      <Popover className="min-w-[150px] overflow-hidden rounded-md border border-border bg-background shadow-md">
        <Menu className="p-1 outline-none">
          {options.map((option) => (
            <MenuItem
              key={option.id}
              onAction={option.onAction}
              className="flex cursor-pointer items-center gap-2 rounded-sm px-2 py-2 text-sm outline-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
            >
              {option.icon && <option.icon className="size-4" />}
              {option.label}
            </MenuItem>
          ))}
        </Menu>
      </Popover>
    </MenuTrigger>
  )
);

PopoverButton.displayName = 'PopoverButton';
