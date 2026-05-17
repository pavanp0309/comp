import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Col } from './Col';
import { Grid } from './Grid';

describe('Grid Layout', () => {
  it('renders children correctly', () => {
    render(
      <Grid cols={24} gutter={4} className="test-grid">
        <Col span={12} className="test-col-left">
          Left
        </Col>
        <Col span={12} className="test-col-right">
          Right
        </Col>
      </Grid>
    );

    expect(screen.getByText('Left')).toBeInTheDocument();
    expect(screen.getByText('Right')).toBeInTheDocument();

    const leftCol = screen.getByText('Left');
    const rightCol = screen.getByText('Right');

    expect(leftCol).toHaveClass('col-span-12');
    expect(rightCol).toHaveClass('col-span-12');

    const grid = leftCol.parentElement;
    expect(grid).toHaveClass('grid');
    expect(grid).toHaveClass('grid-cols-24');
    expect(grid).toHaveClass('gap-4');
  });

  it('renders responsive columns correctly', () => {
    render(
      <Grid cols={{ base: 24, md: 12 }} rowGap={2} colGap={4}>
        <Col span={{ base: 24, md: 6 }}>Responsive</Col>
      </Grid>
    );

    const col = screen.getByText('Responsive');

    expect(col).toHaveClass('col-span-24');
    expect(col).toHaveClass('md:col-span-6');

    const grid = col.parentElement;
    expect(grid).toHaveClass('grid-cols-24');
    expect(grid).toHaveClass('md:grid-cols-12');
    expect(grid).toHaveClass('gap-y-2');
    expect(grid).toHaveClass('gap-x-4');
  });

  it('renders with col offset', () => {
    render(
      <Grid cols={24} gutter={4}>
        <Col span={12} offset={3}>
          Offset Col
        </Col>
      </Grid>
    );

    const col = screen.getByText('Offset Col');
    expect(col).toHaveClass('col-span-12');
    expect(col).toHaveClass('col-start-4');
  });

  it('renders as custom HTML element', () => {
    render(
      <Grid cols={12} as="section">
        <Col span={6} as="article">
          Content
        </Col>
      </Grid>
    );

    const article = screen.getByRole('article');
    expect(article).toBeInTheDocument();
    expect(article.closest('section')).not.toBeNull();
    expect(article).toHaveClass('col-span-6');
  });

  it('renders columns 13-24 correctly', () => {
    render(
      <Grid cols={24} gutter={4}>
        <Col span={13}>Wide Col</Col>
      </Grid>
    );

    const col = screen.getByText('Wide Col');
    expect(col).toHaveClass('col-span-13');
  });
});
