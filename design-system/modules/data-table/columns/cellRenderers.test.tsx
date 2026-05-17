import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BadgeCell, ColorCell, DateCell, FileSizeCell, PercentageCell } from './cellRenderers';

// ── FileSizeCell ──────────────────────────────────────────────────────────────

describe('FileSizeCell', () => {
  it('renders 0 bytes', () => {
    render(<FileSizeCell bytes={0} />);
    expect(screen.getByText('0 Bytes')).toBeInTheDocument();
  });

  it('renders bytes below 1 KB', () => {
    render(<FileSizeCell bytes={512} />);
    expect(screen.getByText('512 Bytes')).toBeInTheDocument();
  });

  it('converts to KB', () => {
    render(<FileSizeCell bytes={1024} decimals={0} />);
    expect(screen.getByText('1 KB')).toBeInTheDocument();
  });

  it('converts to MB with specified decimals', () => {
    render(<FileSizeCell bytes={2097152} decimals={1} />);
    expect(screen.getByText('2 MB')).toBeInTheDocument();
  });

  it('converts to GB', () => {
    render(<FileSizeCell bytes={1073741824} decimals={0} />);
    expect(screen.getByText('1 GB')).toBeInTheDocument();
  });
});

// ── PercentageCell ────────────────────────────────────────────────────────────

describe('PercentageCell', () => {
  it('renders with 0 decimals by default', () => {
    render(<PercentageCell value={42} />);
    expect(screen.getByText('42%')).toBeInTheDocument();
  });

  it('renders with specified decimals', () => {
    render(<PercentageCell value={8.5} decimals={1} />);
    expect(screen.getByText('8.5%')).toBeInTheDocument();
  });

  it('renders zero as 0%', () => {
    render(<PercentageCell value={0} />);
    expect(screen.getByText('0%')).toBeInTheDocument();
  });

  it('renders 100%', () => {
    render(<PercentageCell value={100} />);
    expect(screen.getByText('100%')).toBeInTheDocument();
  });
});

// ── DateCell ──────────────────────────────────────────────────────────────────

describe('DateCell', () => {
  it('renders dash for an invalid date string', () => {
    render(<DateCell date="not-a-date" />);
    expect(screen.getByText('-')).toBeInTheDocument();
  });

  it('renders datetime format (YYYY-MM-DD HH:MM:SS)', () => {
    render(<DateCell date="2024-06-15T14:30:45Z" format="datetime" />);
    const el = screen.getByText(/2024-06-\d+ \d{2}:\d{2}:\d{2}/);
    expect(el).toBeInTheDocument();
  });

  it('accepts a Date object', () => {
    const d = new Date('2024-01-01T00:00:00Z');
    render(<DateCell date={d} format="datetime" />);
    expect(screen.getByText(/2024-01-\d+/)).toBeInTheDocument();
  });
});

// ── BadgeCell ─────────────────────────────────────────────────────────────────

describe('BadgeCell', () => {
  const badgeMap = {
    active: { label: 'Active', className: 'bg-green-100 text-green-800' },
    inactive: { label: 'Inactive', className: 'bg-red-100 text-red-800' },
  };

  it('renders the mapped badge label', () => {
    render(<BadgeCell value="active" badgeMap={badgeMap} />);
    expect(screen.getByText('Active')).toBeInTheDocument();
  });

  it('falls back to the raw value for unmapped keys', () => {
    render(<BadgeCell value="pending" badgeMap={badgeMap} />);
    expect(screen.getByText('pending')).toBeInTheDocument();
  });

  it('applies uppercase class when uppercase is true', () => {
    render(<BadgeCell value="active" badgeMap={badgeMap} uppercase />);
    const badge = screen.getByText('Active');
    expect(badge.className).toContain('uppercase');
  });

  it('does not apply uppercase by default', () => {
    render(<BadgeCell value="active" badgeMap={badgeMap} />);
    const badge = screen.getByText('Active');
    expect(badge.className).not.toContain('uppercase');
  });
});

// ── ColorCell ─────────────────────────────────────────────────────────────────

describe('ColorCell', () => {
  it('renders label when showLabel is true', () => {
    render(<ColorCell color="#ff0000" colorMap={{}} showLabel />);
    expect(screen.getByText('#ff0000')).toBeInTheDocument();
  });

  it('omits label when showLabel is false', () => {
    render(<ColorCell color="#ff0000" colorMap={{}} showLabel={false} />);
    expect(screen.queryByText('#ff0000')).not.toBeInTheDocument();
  });

  it('uses mapped color when key is in colorMap', () => {
    const { container } = render(<ColorCell color="red" colorMap={{ red: '#dc2626' }} showLabel />);
    const swatch = container.querySelector('[style]') as HTMLElement;
    expect(swatch?.style.backgroundColor).toBeTruthy();
  });

  it('falls back to raw color value when not in colorMap', () => {
    const { container } = render(<ColorCell color="#abc123" colorMap={{}} showLabel />);
    const swatch = container.querySelector('[style]') as HTMLElement;
    expect(swatch?.style.backgroundColor).toBeTruthy();
  });
});
