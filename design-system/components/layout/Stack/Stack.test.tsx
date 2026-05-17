import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HStack, Stack, VStack } from './Stack';

describe('Stack', () => {
  it('renders vertical (flex-col) by default', () => {
    render(<Stack>Content</Stack>);
    const el = screen.getByText('Content');
    expect(el).toHaveClass('flex');
    expect(el).toHaveClass('flex-col');
  });

  it('renders horizontal (flex-row) with direction="horizontal"', () => {
    render(<Stack direction="horizontal">Content</Stack>);
    expect(screen.getByText('Content')).toHaveClass('flex-row');
  });

  it('applies gap class', () => {
    render(<Stack gap={4}>Content</Stack>);
    expect(screen.getByText('Content')).toHaveClass('gap-4');
  });

  it('applies responsive gap', () => {
    render(<Stack gap={{ base: 2, md: 6 }}>Content</Stack>);
    const el = screen.getByText('Content');
    expect(el).toHaveClass('gap-2');
    expect(el).toHaveClass('md:gap-6');
  });

  it('applies align and justify', () => {
    render(
      <Stack align="center" justify="between">
        Content
      </Stack>
    );
    const el = screen.getByText('Content');
    expect(el).toHaveClass('items-center');
    expect(el).toHaveClass('justify-between');
  });

  it('applies flex-wrap when wrap=true', () => {
    render(<Stack wrap>Content</Stack>);
    expect(screen.getByText('Content')).toHaveClass('flex-wrap');
  });

  it('renders as custom element', () => {
    render(<Stack as="nav">Nav</Stack>);
    const el = document.querySelector('nav');
    expect(el).not.toBeNull();
  });

  it('applies responsive direction', () => {
    render(<Stack direction={{ base: 'vertical', md: 'horizontal' }}>Content</Stack>);
    const el = screen.getByText('Content');
    expect(el).toHaveClass('flex-col');
    expect(el).toHaveClass('md:flex-row');
  });
});

describe('HStack', () => {
  it('is always flex-row', () => {
    render(<HStack>Content</HStack>);
    expect(screen.getByText('Content')).toHaveClass('flex-row');
  });

  it('passes through props', () => {
    render(
      <HStack gap={6} align="center">
        Content
      </HStack>
    );
    const el = screen.getByText('Content');
    expect(el).toHaveClass('gap-6');
    expect(el).toHaveClass('items-center');
  });
});

describe('VStack', () => {
  it('is always flex-col', () => {
    render(<VStack>Content</VStack>);
    expect(screen.getByText('Content')).toHaveClass('flex-col');
  });
});
