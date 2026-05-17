import { TimePicker } from '@d4ai/x1compoenents/date-time';
import { useState } from 'react';
import type { TimeValue } from 'react-aria-components';
import { Section } from '../shared';

export function TimePickerDemo() {
  const [time12, setTime12] = useState<TimeValue | null>(null);
  const [time24, setTime24] = useState<string | null>('14:30');
  const [amPm, setAmPm] = useState<string>('--');

  const TIME_12H_CONFIG = {
    label: 'Meeting Time',
    description: 'Select a time for the sync.',
    hourCycle: 12 as const,
    onTimeChange: (val: TimeValue | null, period?: string) => {
      setTime12(val);
      setAmPm(period || '--');
    },
  };

  const TIME_24H_CONFIG = {
    label: 'Shift Start',
    hourCycle: 24 as const,
    value: time24,
    onTimeChange: (val: TimeValue | null) => setTime24(val?.toString() || null),
  };

  const DISABLED_TIME_CONFIG = {
    label: 'Disabled State',
    isDisabled: true,
    defaultValue: '09:00',
    description: 'Users cannot modify this time.',
  };

  const INVALID_TIME_CONFIG = {
    label: 'Deadline',
    errorMessage: 'Please select a valid business hour.',
    isInvalid: true,
  };

  return (
    <div className="space-y-10 p-6">
      {/* ── 1. 12-Hour Cycle ── */}
      <Section
        title="12-Hour Cycle (Default)"
        description="Standard time selection with AM/PM period segments."
      >
        <div className="grid gap-8">
          <div className="space-y-4 max-w-sm">
            <TimePicker {...TIME_12H_CONFIG} />

            <div className="p-3 rounded-lg bg-muted/50 border border-border/50 flex flex-col gap-1">
              <p className="text-[10px] font-bold uppercase tracking-wider text-subtle">
                Selected Data
              </p>
              <div className="flex justify-between items-center">
                <code className="text-sm font-mono text-primary">
                  {time12?.toString() || 'null'}
                </code>
                <span className="px-2 py-0.5 rounded bg-info-500/10 text-info-600 text-[10px] font-bold uppercase">
                  {amPm}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ── 2. 24-Hour Cycle & States ── */}
      <Section
        title="24-Hour Cycle & States"
        description="International formats and interactive states."
      >
        <div className="grid gap-8 md:grid-cols-2">
          <div className="space-y-4">
            <TimePicker {...TIME_24H_CONFIG} />
            <div className="p-3 rounded-lg bg-muted/50 border border-border/50">
              <p className="text-[10px] font-bold uppercase tracking-wider text-subtle mb-1">
                String Output
              </p>
              <code className="text-sm font-mono text-primary">{time24 || 'null'}</code>
            </div>
          </div>

          <TimePicker {...DISABLED_TIME_CONFIG} />
        </div>
      </Section>

      {/* ── 3. Validation ── */}
      <Section title="Validation" description="Displaying error states for invalid entries.">
        <div className="grid gap-8 md:grid-cols-2">
          <TimePicker {...INVALID_TIME_CONFIG} />
        </div>
      </Section>
    </div>
  );
}
