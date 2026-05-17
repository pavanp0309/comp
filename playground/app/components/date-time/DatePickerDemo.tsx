import { type ApiRange, DatePicker } from '@d4ai/x1compoenents/date-time';
import { useState } from 'react';
import { Section } from '../shared';

export function DatePickerDemo() {
  const [singleDate, setSingleDate] = useState<string | null>('2026-04-10');
  const [rangeDate, setRangeDate] = useState<ApiRange | null>({
    start: '2026-04-15',
    end: '2026-04-20',
  });

  const SINGLE_SELECTION_CONFIG = {
    label: 'Single Appointment',
    description: 'Choose a preferred date.',
    value: singleDate,
    onChange: setSingleDate,
    disabledRanges: [
      { start: '2026-04-12', end: '2026-04-14' },
      { start: '2026-04-25', end: '2026-04-25' },
    ],
  };

  const RANGE_SELECTION_CONFIG = {
    selectRange: true,
    label: 'Stay Duration',
    description: 'Select check-in and check-out.',
    value: rangeDate,
    onChange: setRangeDate,
  };

  const CONSTRAINTS_CONFIG = {
    label: 'Restricted Range',
    description: 'Only April 2026 is selectable.',
    minValue: '2026-04-01',
    maxValue: '2026-04-30',
    disabledRanges: [
      { start: '2026-04-05', end: '2026-04-07' },
      { start: '2026-04-22', end: '2026-04-24' },
    ],
    // Optional: could still have value/onChange if needed
  };

  const ERROR_STATE_CONFIG = {
    label: 'Error State',
    value: '2026-04-12',
    errorMessage: 'The selected date is an office holiday.',
    onChange: (val) => console.log('Error state changed:', val),
  };

  const DISABLED_STATE_CONFIG = {
    isDisabled: true,
    label: 'Disabled Picker',
    value: '2026-04-01',
    description: 'This field cannot be edited.',
  };

  return (
    <div className="space-y-12 p-6">
      {/* ── 1. Selection Modes ── */}
      <Section title="Selection Modes" description="Spreading every prop from JSON.">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="space-y-4">
            <DatePicker {...SINGLE_SELECTION_CONFIG} />
            <div className="p-2 bg-muted rounded font-mono text-xs text-primary">
              State: {singleDate || 'null'}
            </div>
          </div>

          <div className="space-y-4">
            <DatePicker {...RANGE_SELECTION_CONFIG} />
            <div className="p-2 bg-muted rounded font-mono text-xs text-primary">
              State: {rangeDate ? `${rangeDate.start} - ${rangeDate.end}` : 'null'}
            </div>
          </div>
        </div>
      </Section>

      {/* ── 2. Validation & Constraints ── */}
      <Section title="Validation" description="Constraints and error handling.">
        <div className="grid gap-8 md:grid-cols-2">
          <DatePicker {...CONSTRAINTS_CONFIG} />
          <DatePicker {...ERROR_STATE_CONFIG} />
        </div>
      </Section>

      {/* ── 3. Interactive States ── */}
      <Section title="States" description="Disabled and placeholder examples.">
        <div className="grid gap-8 md:grid-cols-2">
          <DatePicker {...DISABLED_STATE_CONFIG} />
          <DatePicker label="Empty State" description="Manually defined or default." />
        </div>
      </Section>
    </div>
  );
}
