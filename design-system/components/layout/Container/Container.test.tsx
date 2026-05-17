import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Container } from './Container';

describe('Container', () => {
  it('renders children', () => {
    render(<Container>Hello</Container>);
    expect(screen.getByText('Hello')).toBeInTheDocument();
  });

  it('applies max-w-screen-xl and mx-auto by default', () => {
    render(<Container>Content</Container>);
    const el = screen.getByText('Content');
    expect(el).toHaveClass('max-w-screen-xl');
    expect(el).toHaveClass('mx-auto');
  });

  it('applies the correct size class', () => {
    render(<Container size="lg">Content</Container>);
    expect(screen.getByText('Content')).toHaveClass('max-w-screen-lg');
  });

  it('does not apply max-w when fluid', () => {
    render(<Container fluid>Content</Container>);
    const el = screen.getByText('Content');
    expect(el).not.toHaveClass('max-w-screen-xl');
    expect(el).toHaveClass('w-full');
  });

  it('applies px and py token classes', () => {
    render(
      <Container px={6} py={4}>
        Content
      </Container>
    );
    const el = screen.getByText('Content');
    expect(el).toHaveClass('px-6');
    expect(el).toHaveClass('py-4');
  });

  it('renders as a custom element', () => {
    render(<Container as="main">Content</Container>);
    const el = document.querySelector('main');
    expect(el).not.toBeNull();
  });

  it('skips center when center=false', () => {
    render(<Container center={false}>Content</Container>);
    expect(screen.getByText('Content')).not.toHaveClass('mx-auto');
  });
});
