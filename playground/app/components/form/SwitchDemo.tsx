import { Switch } from '@d4ai/x1compoenents/form';
import { Bell, Zap } from 'lucide-react';
import { useState } from 'react';
import { Section } from '../shared';

export function SwitchDemo() {
  const [settings, setSettings] = useState({
    notifications: true,
    darkMode: false,
    security: true,
  });

  const toggle = (key: keyof typeof settings) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // notification-switch.json
  const NOTIFICATION_CONFIG = {
    icon: <Bell className="w-4 h-4 text-slate-400" />,
    label: 'Push Notifications',
    checked: settings.notifications,
    onCheckedChange: () => toggle('notifications'),
  };

  // disabled-switch.json
  const TURBO_MODE_CONFIG = {
    icon: <Zap className="w-4 h-4 text-slate-400" />,
    label: 'Turbo Mode (Disabled)',
    isDisabled: true,
    labelProp: 'Inactive', // Assuming label prop for the Switch itself
  };

  return (
    <div className="p-8 bg-white border border-slate-200 rounded-2xl shadow-sm flex flex-col gap-12">
      <Section title="System Preferences" description="Toggles using spread configurations.">
        <div className="max-w-md space-y-4">
          {[NOTIFICATION_CONFIG, TURBO_MODE_CONFIG].map((cfg, i) => (
            <div
              key={`${i}-config`}
              className={`flex items-center justify-between p-4 rounded-xl border border-slate-100 ${cfg.isDisabled ? 'opacity-60' : 'bg-slate-50/50'}`}
            >
              <div className="flex gap-3 items-center">
                {cfg.icon}
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-slate-700">{cfg.label}</span>
                  {'subLabel' in cfg && (
                    <span className="text-[10px] text-slate-400 font-normal">{cfg.subLabel}</span>
                  )}
                </div>
              </div>
              <Switch
                checked={cfg.checked}
                onCheckedChange={cfg.onCheckedChange}
                isDisabled={cfg.isDisabled}
                label={cfg.labelProp}
              />
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
