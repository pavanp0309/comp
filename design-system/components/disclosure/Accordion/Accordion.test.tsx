import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import type { AccordionItemData } from './Accordion.types';
import { Accordion } from './index';

describe('disclosure/Accordion', () => {
  it('renders the component', () => {
    const data = [
      {
        title: 'Accordion Item 1',
        titleIcon: '',
        defaultExpanded: false,
        disabled: false,
        description: 'Description 1',
      },
      {
        title: 'Accordion Item 2',
        titleIcon: '',
        defaultExpanded: false,
        disabled: false,
        description: 'Description 2',
      },
    ];

    render(<Accordion data={data as AccordionItemData[]} />);
    expect(screen.getByText('Accordion Item 1')).toBeInTheDocument();
    expect(screen.getByText('Accordion Item 2')).toBeInTheDocument();
  });

  it('opens and closes accordion item', async () => {
    const data = [
      {
        title: 'Accordion Item 1',
        titleIcon: '',
        defaultExpanded: false,
        disabled: false,
        description: 'Description 1',
      },
      {
        title: 'Accordion Item 2',
        titleIcon: '',
        defaultExpanded: false,
        disabled: false,
        description: 'Description 2',
      },
    ];

    render(<Accordion data={data as AccordionItemData[]} />);

    expect(screen.getByText('Accordion Item 1')).toBeInTheDocument();
    expect(screen.getByText('Accordion Item 2')).toBeInTheDocument();
    expect(screen.queryByText('Description 2')).not.toBeInTheDocument();

    const accordion2 = screen.getByText('Accordion Item 2');
    await userEvent.click(accordion2);
    expect(screen.getByText('Description 2')).toBeInTheDocument();

    await userEvent.click(accordion2);
    expect(screen.queryByText('Description 2')).not.toBeInTheDocument();
  });

  it('renders with default opened item', () => {
    const defaultOpened = [
      {
        title: 'Accordion Item 1',
        titleIcon: '',
        defaultExpanded: true,
        disabled: false,
        description: 'Description 1',
      },
      {
        title: 'Accordion Item 2',
        titleIcon: '',
        defaultExpanded: false,
        disabled: false,
        description: 'Description 2',
      },
    ];
    render(<Accordion data={defaultOpened as AccordionItemData[]} />);
    expect(screen.getByText('Accordion Item 1')).toBeInTheDocument();
    expect(screen.getByText('Description 1')).toBeInTheDocument();
  });

  it('renders title icons', () => {
    const titleIcon = [
      {
        title: 'Accordion Item 1',
        titleIcon: 'Info',
        defaultExpanded: true,
        disabled: false,
        description: 'Description 1',
      },
      {
        title: 'Accordion Item 2',
        titleIcon: '',
        defaultExpanded: false,
        disabled: false,
        description: 'Description 2',
      },
    ];
    const { container } = render(<Accordion data={titleIcon as AccordionItemData[]} />);

    expect(screen.getByText('Accordion Item 1')).toBeInTheDocument();
    const icon = container.querySelector('.lucide.lucide-info');
    expect(icon).toBeInTheDocument();
  });

  it('renders disabled item', () => {
    const defaultOpened = [
      {
        title: 'Accordion Item 1',
        titleIcon: '',
        defaultExpanded: true,
        disabled: true,
        description: 'Description 1',
      },
      {
        title: 'Accordion Item 2',
        titleIcon: '',
        defaultExpanded: false,
        disabled: false,
        description: 'Description 2',
      },
    ];
    render(<Accordion data={defaultOpened as AccordionItemData[]} />);

    const accordionItem = screen.getByText('Accordion Item 1').closest('[data-disabled]');
    expect(accordionItem).toHaveAttribute('data-disabled', 'true');
  });
});
