import type { ReactElement } from 'react';
import { Button } from '@/components/core/Button';
import type { TableAction } from '@/modules/data-table/types';

export interface DataTableActionButtonsProps {
  actions?: TableAction[];
}

export function DataTableActionButtons({
  actions,
}: DataTableActionButtonsProps): ReactElement | null {
  if (!actions || actions.length === 0) {
    return null;
  }

  return (
    <>
      {actions.map((action) => {
        const Icon = action.icon;
        const iconLeft = Icon && action.iconPosition !== 'right';
        const iconRight = Icon && action.iconPosition === 'right';

        return (
          <Button
            key={action.label}
            variant={action.variant ?? 'primary'}
            size={action.size ?? 'sm'}
            isDisabled={action.isDisabled}
            onPress={action.onClick}
          >
            {iconLeft && <Icon size={14} className="mr-1.5" />}
            {action.label}
            {iconRight && <Icon size={14} className="ml-1.5" />}
          </Button>
        );
      })}
    </>
  );
}
