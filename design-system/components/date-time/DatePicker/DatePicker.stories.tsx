import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { type ApiRange, DatePicker, type RangeProps, type SingleProps } from './index';

const meta: Meta<typeof DatePicker> = {
  title: 'Date Time/Date Picker',
  component: DatePicker,
  argTypes: {
    onChange: { action: 'date changed' },
  },
};

export default meta;
type Story = StoryObj<typeof DatePicker>;

export const Overview: Story = {
  args: {
    label: 'Single Date Picker',
    description: 'Select a single appointment date.',
    value: '2026-02-20',
    minValue: '2026-02-01',
    maxValue: '2026-03-31',
    disabledRanges: [{ start: '2026-02-22', end: '2026-02-24' }],
  },
  render: (args) => {
    const singleArgs = args as SingleProps;
    const [value, setValue] = useState<string | null>(singleArgs.value ?? null);

    return (
      <div className="w-[350px]">
        <DatePicker {...singleArgs} value={value} onChange={setValue} />
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `import { useState } from 'react';
import { DatePicker, type SingleProps } from '@d4ai/x1compoenents/date-time';

export function DatePickerExample() {
  const [value, setValue] = useState<string | null>('2026-02-20');

  const props: SingleProps = {
    label: 'Single Date Picker',
    description: 'Select a single appointment date.',
    value,
    minValue: '2026-02-01',
    maxValue: '2026-03-31',
    disabledRanges: [{ start: '2026-02-22', end: '2026-02-24' }],
    onChange: setValue,
  };

  return (
    <div className="w-[350px]">
      <DatePicker {...props} />
    </div>
  );
}`,
      },
    },
  },
};

export const RangeDefault: Story = {
  args: {
    selectRange: true,
    label: 'Range Date Picker',
    description: 'Select your check-in and check-out dates.',
    value: {
      start: '2026-02-10',
      end: '2026-02-15',
    },
    minValue: '2026-02-01',
    maxValue: '2026-04-30',
    disabledRanges: [
      { start: '2026-02-23', end: '2026-02-26' },
      { start: '2026-03-10', end: '2026-03-15' },
    ],
  },
  render: (args) => {
    const rangeArgs = args as RangeProps;
    const [value, setValue] = useState<ApiRange | null>(rangeArgs.value ?? null);

    return (
      <div className="w-[280px]">
        <DatePicker {...rangeArgs} value={value} onChange={setValue} />
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `import { useState } from 'react';
import { DatePicker, type ApiRange } from '@d4ai/x1compoenents/date-time';

export function DateRangePickerExample() {
  const [value, setValue] = useState<ApiRange | null>({
    start: '2026-02-10',
    end: '2026-02-15',
  });

  return (
    <DatePicker
      selectRange
      label="Range Date Picker"
      description="Select your check-in and check-out dates."
      value={value}
      onChange={setValue}
    />
  );
}`,
      },
    },
  },
};

export const WithErrorMessage: Story = {
  args: {
    label: 'Date with Error',
    errorMessage: 'This date is already fully booked.',
    value: '2026-02-20',
  },
};

export const DisabledPicker: Story = {
  args: {
    label: 'Disabled Input',
    isDisabled: true,
    value: '2026-02-20',
  },
};

export const SingleWithConstraints: Story = {
  args: {
    label: 'Appointment Date',
    description: 'Please select a date within the allowed range.',
    // defaultDate / initial value
    value: '2026-02-20',
    // minValue
    minValue: '2026-02-10',
    // maxValue
    maxValue: '2026-03-25',
    // disabledRanges
    disabledRanges: [
      { start: '2026-02-12', end: '2026-02-14' },
      { start: '2026-02-22', end: '2026-02-23' },
    ],
  },
  render: (args) => {
    const singleArgs = args as SingleProps;
    const [value, setValue] = useState<string | null>(singleArgs.value ?? null);

    return (
      <div className="w-[350px]">
        <DatePicker
          {...singleArgs}
          value={value}
          onChange={(val) => {
            setValue(val);
            console.log('Selected Date String:', val);
          }}
        />

        <div className="mt-4 p-3 bg-gray-50 rounded border border-dashed border-gray-300">
          <code className="text-sm text-blue-600">Choosen Date : {value ?? 'null'}</code>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `import { useState } from 'react';
import { DatePicker } from '@d4ai/x1compoenents/date-time';

export function ConstrainedDatePickerExample() {
  const [value, setValue] = useState<string | null>('2026-02-20');

  return (
    <DatePicker
      label="Appointment Date"
      description="Please select a date within the allowed range."
      value={value}
      minValue="2026-02-10"
      maxValue="2026-03-25"
      disabledRanges={[
        { start: '2026-02-12', end: '2026-02-14' },
        { start: '2026-02-22', end: '2026-02-23' },
      ]}
      onChange={setValue}
    />
  );
}`,
      },
    },
  },
};

export const DateRangeWithConstraints: Story = {
  args: {
    description: 'Select your check-in and check-out dates.',
    value: null,
    minValue: '2026-02-01',
    maxValue: '2026-04-30',
    disabledRanges: [
      { start: '2026-02-23', end: '2026-02-26' },
      { start: '2026-03-10', end: '2026-03-15' },
    ],
    selectRange: true,
  },
  render: (args) => {
    const rangeArgs = args as RangeProps;
    const [value, setValue] = useState<ApiRange | null>(rangeArgs.value ?? null);
    return (
      <div className="w-[350px]">
        <DatePicker {...rangeArgs} value={value} onChange={setValue} />

        <div className="mt-4 p-3 bg-gray-50 rounded border border-dashed border-gray-300">
          <code className="text-sm text-blue-600">Choosen Date : {JSON.stringify(value)}</code>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `import { useState } from 'react';
import { DatePicker, type ApiRange } from '@d4ai/x1compoenents/date-time';

export function ConstrainedDateRangePickerExample() {
  const [value, setValue] = useState<ApiRange | null>(null);

  return (
    <DatePicker
      selectRange
      description="Select your check-in and check-out dates."
      value={value}
      minValue="2026-02-01"
      maxValue="2026-04-30"
      disabledRanges={[
        { start: '2026-02-23', end: '2026-02-26' },
        { start: '2026-03-10', end: '2026-03-15' },
      ]}
      onChange={setValue}
    />
  );
}`,
      },
    },
  },
};
