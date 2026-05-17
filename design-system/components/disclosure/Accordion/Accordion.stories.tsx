import type { Meta, StoryObj } from '@storybook/react-vite';
import type { AccordionItemData } from './Accordion.types';
import { Accordion } from './index';

const meta = {
  title: 'Disclosure/Accordion',
  component: Accordion,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Progressive disclosure of stacked content sections. Use for FAQs, settings groups, and collapsible content panels.',
      },
    },
  },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

const overviewItems: AccordionItemData[] = [
  {
    title: 'What is included in the plan?',
    titleIcon: '',
    defaultExpanded: true,
    disabled: false,
    description:
      'The plan includes access to core features, priority support, and monthly usage reports.',
  },
  {
    title: 'Can I cancel at any time?',
    titleIcon: '',
    defaultExpanded: false,
    disabled: false,
    description: 'Yes, you can cancel your subscription from account settings.',
  },
  {
    title: 'How do I upgrade my plan?',
    titleIcon: '',
    defaultExpanded: false,
    disabled: false,
    description: 'Go to Billing and select a new plan to upgrade instantly.',
  },
];

export const Overview: Story = {
  args: {
    data: overviewItems,
  },
  parameters: {
    docs: {
      source: {
        code: `import { Accordion, type AccordionItemData } from '@d4ai/x1compoenents/disclosure';

const items: AccordionItemData[] = [
  {
    title: 'What is included in the plan?',
    titleIcon: '',
    defaultExpanded: true,
    disabled: false,
    description: 'The plan includes unlimited access to all core features, priority support, and monthly usage reports.',
  },
  {
    title: 'Can I cancel at any time?',
    titleIcon: '',
    defaultExpanded: false,
    disabled: false,
    description: 'Yes, you can cancel your subscription at any time from your account settings.',
  },
  {
    title: 'How do I upgrade my plan?',
    titleIcon: '',
    defaultExpanded: false,
    disabled: false,
    description: 'Go to Billing in your account dashboard and select a new plan to upgrade instantly.',
  },
];

export function AccordionExample() {
  return <Accordion data={items} />;
}`,
      },
    },
  },
};

const itemsWithTitleIcons: AccordionItemData[] = [
  {
    title: 'Twitter',
    titleIcon: 'Twitter',
    defaultExpanded: true,
    disabled: false,
    description:
      'Twitter (now called X) is used as a microblogging and social networking platform for sharing short posts (tweets) of text, images, and videos, enabling real-time updates, news, opinions, and connecting with others globally through following, retweeting, hashtags, and direct messaging, serving purposes from personal communication to following live events, brands, and public figures.',
  },
  {
    title: 'Instagram',
    titleIcon: 'Instagram',
    defaultExpanded: false,
    disabled: false,
    description:
      'Instagram is a popular mobile-first social media platform used for sharing photos, videos, and short-form Reels, alongside temporary 24-hour Stories and private messaging.',
  },
  {
    title: 'Facebook',
    titleIcon: 'Facebook',
    defaultExpanded: false,
    disabled: false,
    description:
      'Facebook is a major social networking platform owned by Meta with over 3 billion monthly active users as of early 2026. It is primarily used to connect with friends and family, share photos, videos, and updates, and join groups based on shared interests.',
  },
];

export const WithTitleIcons: Story = {
  args: {
    data: itemsWithTitleIcons,
  },
};

const disabledItems: AccordionItemData[] = [
  {
    title: 'Accordion Item #1',
    titleIcon: '',
    defaultExpanded: true,
    disabled: true,
    description:
      ' Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.',
  },
  {
    title: 'Accordion Item #2',
    titleIcon: '',
    defaultExpanded: false,
    disabled: false,
    description:
      ' Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.',
  },
  {
    title: 'Accordion Item #3',
    titleIcon: '',
    defaultExpanded: false,
    disabled: false,
    description:
      "This is the second item's accordion body. It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It's also worth noting that just about any HTML can go within the accordion body , though the transition does limit overflow.",
  },
];

export const Disabled: Story = {
  args: {
    data: disabledItems,
  },
};
