import { Button, IconButton, LoadingButton, PopoverButton } from '@d4ai/x1compoenents/core';
import {
  BookTemplateIcon,
  Copy,
  Edit,
  EllipsisVertical,
  FileText,
  Plus,
  Settings,
  Table,
  Trash2,
} from 'lucide-react';
import { Section } from '../shared';

const BUTTON_VARIANTS = [
  { id: 'b1', variant: 'primary', label: 'Primary' },
  { id: 'b2', variant: 'secondary', label: 'Secondary' },
  { id: 'b3', variant: 'outline', label: 'Outline' },
  { id: 'b4', variant: 'ghost', label: 'Ghost' },
  { id: 'b5', variant: 'destructive', label: 'Danger' },
  { id: 'b6', variant: 'primary', label: 'Disabled', isDisabled: true },
] as const;

const ICON_BUTTONS = [
  { id: 'i1', ariaLabel: 'Add item', icon: <Plus size={16} />, variant: 'primary' },
  { id: 'i2', ariaLabel: 'Edit item', icon: <Edit size={16} />, variant: 'outline' },
  { id: 'i3', ariaLabel: 'Settings', icon: <Settings size={16} />, variant: 'secondary' },
  {
    id: 'i4',
    label: 'Sign Out',
    iconName: 'LogOut',
    variant: 'destructive',
    iconPosition: 'right',
  },
  { id: 'i5', label: 'Download Files', iconName: 'Download', variant: 'primary' },
] as const;

const POPOVER_CONFIGS = [
  {
    id: 'p1',
    label: 'Export Data',
    variant: 'primary',
    options: [
      { id: 'pdf', label: 'Save as PDF', icon: FileText, onAction: () => {} },
      { id: 'csv', label: 'Save as CSV', icon: Table, onAction: () => {} },
      { id: 'delete', label: 'Delete All', icon: Trash2, onAction: () => {} },
    ],
  },
  {
    id: 'p2',
    label: 'Menu Options',
    variant: 'secondary',
    options: [
      { id: 'copy', label: 'Copy Link', icon: Copy, onAction: () => {} },
      { id: 'settings', label: 'Settings', icon: Settings, onAction: () => {} },
    ],
  },
  {
    id: 'p3',
    label: 'Delete Options',
    variant: 'destructive',
    options: [
      { id: 'delete', label: 'Delete Forever', icon: Trash2, onAction: () => {} },
      { id: 'temp', label: 'Delete Temporarily', icon: BookTemplateIcon, onAction: () => {} },
    ],
  },
] as const;

// --- Component ---

export function ButtonDemo() {
  return (
    <div className="space-y-10 p-6">
      {/* ── 1. Standard Buttons ── */}
      <Section title="Button" description="Core action control with semantic intents.">
        <div className="flex flex-wrap items-center gap-3">
          {BUTTON_VARIANTS.map((cfg) => (
            <Button key={cfg.id} variant={cfg.variant} isDisabled={cfg.isDisabled}>
              {cfg.label}
            </Button>
          ))}
        </div>
      </Section>

      {/* ── 2. Icon Buttons ── */}
      <Section title="IconButton" description="Compact icon-only actions or icon-label combos.">
        <div className="flex flex-wrap items-center gap-3">
          {ICON_BUTTONS.map((cfg) => (
            <IconButton
              key={cfg.id}
              aria-label={cfg.ariaLabel}
              icon={cfg.icon}
              variant={cfg.variant}
              label={cfg.label}
              iconName={cfg.iconName}
              iconPosition={cfg.iconPosition}
            />
          ))}
          {/* Edge case demonstration */}
          <IconButton icon={<EllipsisVertical size={20} />} label="Load More" variant="secondary" />
        </div>
      </Section>

      {/* ── 3. Loading States ── */}
      <Section
        title="LoadingButton"
        description="Buttons with built-in asynchronous state handling."
      >
        <div className="flex flex-wrap items-center gap-3">
          <LoadingButton isLoading={true}>Submit</LoadingButton>
        </div>
      </Section>

      {/* ── 4. Popover / Menu Buttons ── */}
      <Section title="PopoverButton" description="Action buttons that trigger a dropdown menu.">
        <div className="flex flex-wrap items-center gap-3">
          {POPOVER_CONFIGS.map((cfg) => (
            <PopoverButton
              key={cfg.id}
              variant={cfg.variant}
              options={cfg.options}
              label={cfg.label}
            />
          ))}
        </div>
      </Section>
    </div>
  );
}
