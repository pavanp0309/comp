import type { Meta, StoryObj } from '@storybook/react-vite';
import { Frown, Laugh, Medal, Meh, Smile, SmilePlus, ThumbsDown, ThumbsUp } from 'lucide-react';
import React, { useState } from 'react';
import { Rating } from './index';

const meta: Meta<typeof Rating> = {
  title: 'Sliders And Pickers/Rating',
  component: Rating,
  render: (args) => {
    const [value, setValue] = useState(args.value ?? 0);
    return <Rating {...args} value={value} onChange={setValue} />;
  },
};

export default meta;
type Story = StoryObj<typeof Rating>;

export const Overview: Story = {
  args: {
    label: 'Standard Rating',
    maxValue: 5,
  },
  parameters: {
    docs: {
      source: {
        code: `import { useState } from 'react';
import { Rating } from '@d4ai/x1compoenents/sliders-pickers';

export function RatingExample() {
  const [value, setValue] = useState(0);

  return (
    <Rating
      label="Standard Rating"
      maxValue={5}
      value={value}
      onChange={setValue}
    />
  );
}`,
      },
    },
  },
};

export const WithLabels: Story = {
  args: {
    label: 'Standard Rating',
    maxValue: 5,
    descriptions: ['Poor', 'Fair', 'Good', 'Great', 'Excellent'],
  },
};

export const MoodRating: Story = {
  args: {
    label: 'How are you feeling?',
    maxValue: 5,
    icons: [
      <Frown key="frown" />,
      <Meh key="meh" />,
      <Smile key="smile" />,
      <SmilePlus key="plus" />,
      <Laugh key="laugh" />,
    ],
    descriptions: ['Terrible', 'Bad', 'Okay', 'Good', 'Amazing'],
  },
};

export const Achievement: Story = {
  args: {
    label: 'Rank Achieved',
    maxValue: 3,
    descriptions: ['Bronze', 'Silver', 'Gold'],
    icons: [
      <Medal key="bronze" className="text-[#CD7F32]" />,
      <Medal key="silver" className="text-[#C0C0C0]" />,
      <Medal key="gold" className="text-[#FFD700]" />,
    ],
  },
  render: (args) => {
    const [val, setVal] = React.useState<number | undefined>(0);
    return <Rating {...args} value={val} onChange={setVal} />;
  },
  parameters: {
    docs: {
      source: {
        code: `import { useState } from 'react';
import { Medal } from 'lucide-react';
import { Rating } from '@d4ai/x1compoenents/sliders-pickers';

export function AchievementRatingExample() {
  const [value, setValue] = useState<number | undefined>(0);

  return (
    <Rating
      label="Rank Achieved"
      maxValue={3}
      value={value}
      onChange={setValue}
      descriptions={['Bronze', 'Silver', 'Gold']}
      icons={[
        <Medal key="bronze" className="text-[#CD7F32]" />,
        <Medal key="silver" className="text-[#C0C0C0]" />,
        <Medal key="gold" className="text-[#FFD700]" />,
      ]}
    />
  );
}`,
      },
    },
  },
};

export const Thumbs: Story = {
  args: {
    label: 'Would you recommend us?',
    maxValue: 2,
    icons: [<ThumbsDown key="down" />, <ThumbsUp key="up" />],
    descriptions: ['No!', 'Yes!'],
  },
};
