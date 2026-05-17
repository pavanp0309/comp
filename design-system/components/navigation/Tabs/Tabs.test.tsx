import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Tabs } from './index';
import type { TabsItemData } from './Tabs.types';

describe('navigation/Tabs', () => {
  it('renders the component', () => {
    const data = [
      {
        title: 'Twitter',
        titleIcon: '',
        disabled: false,
        content: 'Twitter Content',
      },
      {
        title: 'Instagram',
        titleIcon: '',
        disabled: false,
        content: 'Instagram Content',
      },
    ];

    render(<Tabs data={data as TabsItemData[]} />);
    expect(screen.getByText('Twitter')).toBeInTheDocument();
    expect(screen.getByText('Instagram')).toBeInTheDocument();
  });

  it('switches tabs on click', async () => {
    const data = [
      {
        title: 'Twitter',
        titleIcon: '',
        disabled: false,
        content: 'Twitter Content',
      },
      {
        title: 'Instagram',
        titleIcon: '',
        disabled: false,
        content: 'Instagram Content',
      },
    ];

    render(<Tabs data={data as TabsItemData[]} />);

    expect(screen.getByText('Twitter')).toBeInTheDocument();
    expect(screen.getByText('Instagram')).toBeInTheDocument();

    const tab2 = screen.getByText('Instagram');
    await userEvent.click(tab2);
    expect(screen.getByText('Instagram Content')).toBeInTheDocument();

    const tab1 = screen.getByText('Twitter');
    await userEvent.click(tab1);
    expect(screen.queryByText('Twitter Content')).toBeInTheDocument();
  });

  it('renders title icons', () => {
    const data = [
      {
        title: 'Info',
        titleIcon: 'Info',
        disabled: false,
        content: 'Info',
      },
    ];
    const { container } = render(<Tabs data={data as TabsItemData[]} />);

    const icon = container.querySelector('.lucide.lucide-info');
    expect(icon).toBeInTheDocument();
  });

  it('renders disabled tabs', () => {
    const data = [
      {
        title: 'Accordion Item 1',
        titleIcon: '',
        disabled: true,
        content: 'Description 1',
      },
      {
        title: 'Accordion Item 2',
        titleIcon: '',
        disabled: false,
        content: 'Description 2',
      },
    ];
    render(<Tabs data={data as TabsItemData[]} />);

    const accordionItem = screen.getByText('Accordion Item 1').closest('[data-disabled]');
    expect(accordionItem).toHaveAttribute('data-disabled', 'true');
  });
});
