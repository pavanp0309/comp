import { Checkbox } from '@d4ai/x1compoenents/form';
import { useState } from 'react';
import { Section } from '../shared';

export function CheckboxDemo() {
  const [tasks, setTasks] = useState([
    { id: 1, label: 'Review pull requests', completed: true },
    { id: 2, label: 'Update documentation', completed: false },
    { id: 3, label: 'Client meeting at 3pm', completed: false },
  ]);

  const TERMS_CONFIG = {
    label: 'I agree to the Terms of Service',
    onCheckedChange: (checked: boolean) => console.log('TOS Checked:', checked),
  };

  const NEWSLETTER_CONFIG = {
    label: 'I want to receive the weekly newsletter (Always checked)',
    checked: true,
  };

  const DIAGNOSTICS_CONFIG = {
    label: 'Share diagnostic data (Disabled)',
    isDisabled: true,
  };

  return (
    <div className="p-8 bg-white rounded-2xl shadow-sm flex flex-col gap-12">
      <Section title="Task Management" description="Checkboxes driven by list state.">
        <div className="space-y-3 max-w-sm">
          {tasks.map((task) => (
            <div
              key={task.id}
              className={`flex items-center gap-3 p-3 rounded-lg border transition-colors ${
                task.completed ? 'bg-emerald-50/50 border-emerald-100' : 'bg-white border-slate-200'
              }`}
            >
              <Checkbox
                checked={task.completed}
                onCheckedChange={() =>
                  setTasks(
                    tasks.map((t) => (t.id === task.id ? { ...t, completed: !t.completed } : t))
                  )
                }
              />
              <span
                className={`text-sm ${task.completed ? 'text-emerald-700 line-through' : 'text-slate-600'}`}
              >
                {task.label}
              </span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Legal & Permissions" description="Spreading props from isolated configs.">
        <div className="space-y-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
          <Checkbox {...TERMS_CONFIG} />
          <Checkbox {...NEWSLETTER_CONFIG} />
          <Checkbox {...DIAGNOSTICS_CONFIG} />
        </div>
      </Section>
    </div>
  );
}
