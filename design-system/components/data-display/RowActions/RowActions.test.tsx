import { fireEvent, render, screen } from '@testing-library/react';
import { Star } from 'lucide-react';
import { describe, expect, it, vi } from 'vitest';
import { RowActions } from './RowActions';

type TestRow = {
  id: number;
};

describe('RowActions', () => {
  it('uses default labels and icons for common action keys', () => {
    const row = { id: 1 };
    const onEdit = vi.fn();
    const onDelete = vi.fn();

    render(
      <RowActions<TestRow>
        row={row}
        visibleCount={2}
        items={[
          { type: 'edit', onClick: onEdit },
          { type: 'delete', onClick: onDelete },
        ]}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Edit' }));
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));

    expect(onEdit).toHaveBeenCalledWith(row);
    expect(onDelete).toHaveBeenCalledWith(row);
  });

  it('keeps custom labels and icons customizable', () => {
    const row = { id: 2 };
    const onFeature = vi.fn();

    render(
      <RowActions<TestRow>
        row={row}
        items={[{ type: 'feature', icon: Star, label: 'Feature', onClick: onFeature }]}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Feature' }));

    expect(onFeature).toHaveBeenCalledWith(row);
  });
});
