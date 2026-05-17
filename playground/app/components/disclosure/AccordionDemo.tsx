import { Accordion } from '@d4ai/x1compoenents/disclosure';
import type { AccordionItemData } from '@d4ai/x1compoenents/disclosure/Accordion.types';
import { Section } from '../shared';

export function AccordionDemo() {
  const basicData: AccordionItemData[] = [
    {
      title: 'What is this design system?',
      description:
        'It is a collection of reusable components guided by clear standards that can be assembled together to build any number of applications.',
      defaultExpanded: true,
    },
    {
      title: 'How do I install it?',
      description:
        'You can install the package via npm or yarn using @d4ai/x1compoenents. Make sure you have Tailwind CSS configured.',
    },
    {
      title: 'Is it accessible?',
      description:
        'Yes, all components are built on top of React Aria to ensure high accessibility standards and keyboard navigation.',
    },
  ];

  const iconData: AccordionItemData[] = [
    {
      title: 'Lightning Fast',
      titleIcon: 'Zap',
      description: 'Optimized for performance with minimal re-renders and small bundle sizes.',
    },
    {
      title: 'Secure by Default',
      titleIcon: 'ShieldCheck',
      description: 'Built-in protection against common injection patterns and sanitized inputs.',
    },
  ];

  const mixedStateData: AccordionItemData[] = [
    {
      title: 'Available Section',
      description: 'This section is interactive and can be toggled freely.',
    },
    {
      title: 'Disabled Section',
      description: 'You cannot see this content because the item is disabled.',
      disabled: true,
    },
  ];

  return (
    <div className="space-y-10">
      <Section
        title="Basic Accordion"
        description="Standard stacked list of collapsible items. Only one can be open at a time."
      >
        <div className="max-w-3xl">
          <Accordion data={basicData} />
        </div>
      </Section>

      <Section
        title="Icon Support"
        description="Enhance scannability by adding icons to the accordion triggers."
      >
        <div className="max-w-3xl">
          <Accordion data={iconData} />
        </div>
      </Section>

      <Section
        title="Disabled States"
        description="Individual items can be disabled to prevent user interaction."
      >
        <div className="max-w-3xl">
          <Accordion data={mixedStateData} />
        </div>
      </Section>
    </div>
  );
}
