import { Badge } from '@d4ai/x1compoenents/core';
import { Section } from '../shared';

const SEMANTIC_VARIANTS = [
  { id: 'v-1', variant: 'default', label: 'Default' },
  { id: 'v-2', variant: 'secondary', label: 'Secondary' },
  { id: 'v-3', variant: 'info', label: 'Info' },
  { id: 'v-4', variant: 'success', label: 'Success' },
  { id: 'v-5', variant: 'warning', label: 'Warning' },
  { id: 'v-6', variant: 'error', label: 'Error' },
] as const;

const SIZE_VARIANTS = [
  { id: 's-1', size: 'sm', label: 'Small' },
  { id: 's-2', size: 'md', label: 'Medium' },
  { id: 's-3', size: 'lg', label: 'Large' },
] as const;

const STATUS_INDICATORS = [
  { id: 'st-1', variant: 'success', label: 'Active', uppercase: true },
  { id: 'st-2', variant: 'error', label: 'Offline', uppercase: true },
  { id: 'st-3', variant: 'warning', label: 'Pending', uppercase: true },
  { id: 'st-4', variant: 'secondary', label: 'Archived', uppercase: false },
] as const;

export function BadgeDemo() {
  return (
    <div className="space-y-10 p-6">
      {/* ── 1. Semantic Intents ── */}
      <Section
        title="Badge Variants"
        description="Core semantic colors for different feedback intents."
      >
        <div className="flex flex-wrap items-center gap-3">
          {SEMANTIC_VARIANTS.map((cfg) => (
            <Badge key={cfg.id} variant={cfg.variant}>
              {cfg.label}
            </Badge>
          ))}
        </div>
      </Section>

      {/* ── 2. Size Variations ── */}
      <Section title="Badge Sizes" description="Standard size tokens for hierarchical emphasis.">
        <div className="flex flex-wrap items-end gap-3">
          {SIZE_VARIANTS.map((cfg) => (
            <Badge key={cfg.id} size={cfg.size}>
              {cfg.label}
            </Badge>
          ))}
        </div>
      </Section>

      {/* ── 3. Status Patterns ── */}
      <Section
        title="Status & Transformation"
        description="Using uppercase transformation for administrative status labels."
      >
        <div className="flex flex-wrap items-center gap-3">
          {STATUS_INDICATORS.map((cfg) => (
            <Badge key={cfg.id} variant={cfg.variant} uppercase={cfg.uppercase}>
              {cfg.label}
            </Badge>
          ))}
        </div>
      </Section>
    </div>
  );
}
