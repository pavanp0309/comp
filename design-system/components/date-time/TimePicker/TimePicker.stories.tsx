import { Time } from '@internationalized/date';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import type { TimeValue } from 'react-aria-components';
import { TimePicker } from './index';

const meta: Meta<typeof TimePicker> = {
  title: 'Date Time/Time Picker',
  component: TimePicker,
  argTypes: {
    onTimeChange: { action: 'time changed' },
  },
};

export default meta;
type Story = StoryObj<typeof TimePicker>;

export const Overview: Story = {
  args: {
    label: 'Standard Time Picker',
    description: 'Select a time (12h format).',
    hourCycle: 12,
    value: new Time(9, 0),
  },
  render: (args) => {
    const [value, setValue] = useState<TimeValue | null>(args.value as TimeValue);
    const [amPm, setAmPm] = useState<string | undefined>('AM');

    return (
      <div className="w-[350px]">
        <TimePicker
          {...args}
          value={value}
          onTimeChange={(val, period) => {
            setValue(val);
            setAmPm(period);
          }}
        />
        <div className="mt-4 p-3 bg-gray-50 rounded border border-dashed border-gray-300">
          <code className="text-sm text-blue-600">
            Selected: {value?.toString() ?? 'null'} <span className="font-bold">({amPm})</span>
          </code>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `import { useState } from 'react';
import { Time } from '@internationalized/date';
import type { TimeValue } from 'react-aria-components';
import { TimePicker } from '@d4ai/x1compoenents/date-time';

export function TimePickerExample() {
  const [value, setValue] = useState<TimeValue | null>(new Time(9, 0));
  const [amPm, setAmPm] = useState<string | undefined>('AM');

  return (
    <div className="w-[350px]">
      <TimePicker
        label="Standard Time Picker"
        description="Select a time (12h format)."
        hourCycle={12}
        value={value}
        onTimeChange={(val, period) => {
          setValue(val);
          setAmPm(period);
        }}
      />
      <p>Selected: {value?.toString()} ({amPm})</p>
    </div>
  );
}`,
      },
    },
  },
};

export const TwentyFourHour: Story = {
  args: {
    label: 'Military Time Picker',
    description: 'Select a time using the 24-hour clock.',
    hourCycle: 24,
    value: new Time(14, 30),
  },
  render: (args) => {
    const [value, setValue] = useState<TimeValue | null>(args.value as TimeValue);
    return (
      <div className="w-[350px]">
        <TimePicker {...args} value={value} onTimeChange={(val) => setValue(val)} />
        <div className="mt-2 text-xs text-gray-500 font-mono">Raw Value: {value?.toString()}</div>
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `import { useState } from 'react';
import { Time } from '@internationalized/date';
import type { TimeValue } from 'react-aria-components';
import { TimePicker } from '@d4ai/x1compoenents/date-time';

export function TwentyFourHourTimePickerExample() {
  const [value, setValue] = useState<TimeValue | null>(new Time(14, 30));

  return (
    <TimePicker
      label="Military Time Picker"
      description="Select a time using the 24-hour clock."
      hourCycle={24}
      value={value}
      onTimeChange={setValue}
    />
  );
}`,
      },
    },
  },
};

export const WithErrorMessage: Story = {
  args: {
    label: 'Time with Error',
    errorMessage: 'This time slot is no longer available.',
    hourCycle: 12,
    value: new Time(10, 0),
    isInvalid: true,
  },
};

export const DisabledPicker: Story = {
  args: {
    label: 'Disabled Input',
    isDisabled: true,
    hourCycle: 12,
    value: new Time(12, 0),
  },
};

export const GridContextLayout: Story = {
  args: {
    hourCycle: 12,
  },
  render: (args) => {
    return (
      <div className="w-[900px]">
        <div className="grid grid-cols-3 gap-6">
          <TimePicker {...args} label="Start Time" defaultValue={new Time(8, 0)} />
          <TimePicker {...args} label="Break Time" defaultValue={new Time(12, 0)} />
          <TimePicker {...args} label="End Time" defaultValue={new Time(17, 0)} />
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `import { Time } from '@internationalized/date';
import { TimePicker } from '@d4ai/x1compoenents/date-time';

export function ScheduleTimePickersExample() {
  return (
    <div className="grid grid-cols-3 gap-6">
      <TimePicker label="Start Time" hourCycle={12} defaultValue={new Time(8, 0)} />
      <TimePicker label="Break Time" hourCycle={12} defaultValue={new Time(12, 0)} />
      <TimePicker label="End Time" hourCycle={12} defaultValue={new Time(17, 0)} />
    </div>
  );
}`,
      },
    },
  },
};
