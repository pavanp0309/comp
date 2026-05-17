import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './Card';

describe('core/Card', () => {
  // --- Card root ---

  it('renders children', () => {
    render(<Card>Hello</Card>);
    expect(screen.getByText('Hello')).toBeInTheDocument();
  });

  it('applies elevated variant classes by default', () => {
    const { container } = render(<Card>content</Card>);
    const card = container.firstChild as HTMLElement;
    expect(card).toHaveClass('shadow-md');
    expect(card).toHaveClass('bg-card');
  });

  it('applies outlined variant classes', () => {
    const { container } = render(<Card variant="outlined">content</Card>);
    const card = container.firstChild as HTMLElement;
    expect(card).not.toHaveClass('shadow-md');
    expect(card).toHaveClass('border-border');
  });

  it('applies flat variant classes', () => {
    const { container } = render(<Card variant="flat">content</Card>);
    const card = container.firstChild as HTMLElement;
    expect(card).toHaveClass('bg-muted');
    expect(card).not.toHaveClass('shadow-md');
  });

  it('applies ghost variant classes', () => {
    const { container } = render(<Card variant="ghost">content</Card>);
    const card = container.firstChild as HTMLElement;
    expect(card).toHaveClass('bg-transparent');
  });

  it('applies radius class', () => {
    const { container } = render(<Card radius="xl">content</Card>);
    expect(container.firstChild).toHaveClass('rounded-2xl');
  });

  it('merges custom className', () => {
    const { container } = render(<Card className="w-80">content</Card>);
    expect(container.firstChild).toHaveClass('w-80');
  });

  it('forwards arbitrary div props', () => {
    render(<Card data-testid="my-card">content</Card>);
    expect(screen.getByTestId('my-card')).toBeInTheDocument();
  });

  // --- CardHeader ---

  it('renders CardHeader children', () => {
    render(
      <CardHeader>
        <span>Header content</span>
      </CardHeader>
    );
    expect(screen.getByText('Header content')).toBeInTheDocument();
  });

  it('renders arbitrary children including buttons', () => {
    render(
      <CardHeader>
        <span>Title</span>
        <button type="button">Edit</button>
      </CardHeader>
    );
    expect(screen.getByRole('button', { name: 'Edit' })).toBeInTheDocument();
  });

  it('applies default padding classes', () => {
    const { container } = render(
      <CardHeader>
        <span>Title</span>
      </CardHeader>
    );
    expect(container.firstChild).toHaveClass('px-5', 'pt-5');
  });

  // --- CardTitle ---

  it('renders CardTitle as h3', () => {
    render(<CardTitle>My Title</CardTitle>);
    expect(screen.getByRole('heading', { level: 3, name: 'My Title' })).toBeInTheDocument();
  });

  // --- CardDescription ---

  it('renders CardDescription', () => {
    render(<CardDescription>Subtitle text</CardDescription>);
    expect(screen.getByText('Subtitle text')).toBeInTheDocument();
  });

  // --- CardContent ---

  it('renders CardContent children', () => {
    render(<CardContent>Body</CardContent>);
    expect(screen.getByText('Body')).toBeInTheDocument();
  });

  it('applies padding classes by default', () => {
    const { container } = render(<CardContent>Body</CardContent>);
    expect(container.firstChild).toHaveClass('px-5', 'py-4');
  });

  it('removes padding when flush is true', () => {
    const { container } = render(<CardContent flush>Body</CardContent>);
    expect(container.firstChild).not.toHaveClass('px-5');
    expect(container.firstChild).not.toHaveClass('py-4');
  });

  // --- CardFooter ---

  it('renders CardFooter children', () => {
    render(
      <CardFooter>
        <button type="button">OK</button>
      </CardFooter>
    );
    expect(screen.getByRole('button', { name: 'OK' })).toBeInTheDocument();
  });

  it('applies end alignment by default', () => {
    const { container } = render(<CardFooter>content</CardFooter>);
    expect(container.firstChild).toHaveClass('justify-end');
  });

  it('applies between alignment', () => {
    const { container } = render(<CardFooter align="between">content</CardFooter>);
    expect(container.firstChild).toHaveClass('justify-between');
  });

  it('applies divided border when divided is true', () => {
    const { container } = render(<CardFooter divided>content</CardFooter>);
    expect(container.firstChild).toHaveClass('border-t', 'border-border');
  });

  it('does not apply border when divided is false', () => {
    const { container } = render(<CardFooter>content</CardFooter>);
    expect(container.firstChild).not.toHaveClass('border-t');
  });

  // --- Full composition ---

  it('renders full card composition', () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Revenue</CardTitle>
          <CardDescription>Last 30 days</CardDescription>
          <button type="button">Edit</button>
        </CardHeader>
        <CardContent>
          <p>$12,345</p>
        </CardContent>
        <CardFooter divided>
          <button type="button">Cancel</button>
          <button type="button">Confirm</button>
        </CardFooter>
      </Card>
    );

    expect(screen.getByRole('heading', { name: 'Revenue' })).toBeInTheDocument();
    expect(screen.getByText('Last 30 days')).toBeInTheDocument();
    expect(screen.getByText('$12,345')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Edit' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Cancel' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Confirm' })).toBeInTheDocument();
  });
});
