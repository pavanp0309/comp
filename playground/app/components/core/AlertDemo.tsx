import { Alert } from '@d4ai/x1compoenents/core';
import {
  AlarmClock,
  AlertCircle,
  AlertTriangle,
  Bell,
  CheckCircle2,
  Info,
  Moon,
  Phone,
  Sun,
} from 'lucide-react';
import { Section } from '../shared';

const TINTED_ALERTS_CONFIG = [
  { id: 'primary', variant: 'primary', icon: Bell, title: 'Primary Alert' },
  { id: 'success', variant: 'success', icon: CheckCircle2, title: 'Success Alert' },
  { id: 'error', variant: 'error', icon: AlertCircle, title: 'Error Alert' },
  { id: 'warning', variant: 'warning', icon: AlertTriangle, title: 'Warning Alert' },
  { id: 'info', variant: 'info', icon: Info, title: 'Info Alert' },
  { id: 'light', variant: 'light', icon: Sun, title: 'Light Alert' },
  { id: 'dark', variant: 'dark', icon: Moon, title: 'Dark Alert' },
] as const;

const SOLID_ALERTS_CONFIG = [
  {
    id: 'crit-01',
    variant: 'error',
    icon: AlertCircle,
    title: 'System Critical',
    description: 'A fatal error occurred. Immediate action is required to restore services.',
  },
  {
    id: 'dep-01',
    variant: 'success',
    icon: CheckCircle2,
    title: 'Deployment Successful',
    description: 'Your project is now live on the production server.',
  },
] as const;

const ACTIONS_FOOTERS_CONFIG = [
  {
    id: 'act-01',
    variant: 'warning',
    icon: Phone,
    title: 'Update Available',
    description: 'A new version of the system is ready to install with security patches.',
    action: { label: 'Upgrade Now', onClick: () => alert('Upgrading...') },
  },
  {
    id: 'act-02',
    variant: 'info',
    icon: AlarmClock,
    title: 'Scheduled Maintenance',
    description: 'The site will be offline for 2 hours tonight starting at 12:00 AM PST.',
    footerText: 'Maintenance ID: MNT-9902',
    onClose: () => console.log('Info alert dismissed'),
  },
  {
    id: 'act-03',
    variant: 'error',
    title: 'Dismissible Alert',
    description: 'Click the X on the right to trigger the exit animation.',
    onClose: () => console.log('Dismissed'),
    hasBorder: true,
  },
] as const;

export function AlertDemo() {
  return (
    <div className="space-y-8 p-6">
      {/* ── 1. Tinted Alerts ── */}
      <Section
        title="Tinted Alerts"
        description="Default subtle background with matching text color."
      >
        <div className="grid gap-4">
          {TINTED_ALERTS_CONFIG.map((cfg) => (
            <Alert
              key={cfg.id}
              variant={cfg.variant}
              icon={cfg.icon}
              title={cfg.title}
              description="This is a subtle tinted alert for general feedback."
            />
          ))}
        </div>
      </Section>

      {/* ── 2. Solid Alerts ── */}
      <Section
        title="Solid Alerts"
        description="High-emphasis alerts using bold background colors."
      >
        <div className="grid gap-4">
          {SOLID_ALERTS_CONFIG.map((cfg) => (
            <Alert
              key={cfg.id}
              variant={cfg.variant}
              isSolid
              icon={cfg.icon}
              title={cfg.title}
              description={cfg.description}
            />
          ))}
        </div>
      </Section>

      {/* ── 3. Actions & Footers ── */}
      <Section
        title="Actions & Footers"
        description="Alerts with dismiss buttons, footers, and call-to-action buttons."
      >
        <div className="grid gap-6">
          {ACTIONS_FOOTERS_CONFIG.map((cfg) => (
            <Alert
              key={cfg.id}
              variant={cfg.variant}
              icon={cfg.icon}
              title={cfg.title}
              description={cfg.description}
              action={cfg.action}
              footerText={cfg.footerText}
              onClose={cfg.onClose}
              hasBorder={cfg.hasBorder}
            />
          ))}
        </div>
      </Section>
    </div>
  );
}
