import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { useMemo, useState } from 'react';

const semanticColors = [
  '--color-brand',
  '--color-primary',
  '--color-background',
  '--color-surface',
  '--color-card',
  '--color-popover',
  '--color-overlay',
  '--color-success',
  '--color-info',
  '--color-warning',
  '--color-error',
  '--color-destructive',
  '--color-muted',
  '--color-accent',
  '--color-border',
  '--color-input',
  '--color-ring',
];

type ColorScaleGroup = {
  title: string;
  description: string;
  tokens: string[];
};

const colorScaleGroups: ColorScaleGroup[] = [
  {
    title: 'Surface Scale',
    description: 'Surface layer tokens for neutral tinted backgrounds and panel surfaces.',
    tokens: [
      '--color-surface-50',
      '--color-surface-100',
      '--color-surface-200',
      '--color-surface-300',
      '--color-surface-400',
      '--color-surface-500',
      '--color-surface-600',
      '--color-surface-700',
      '--color-surface-800',
      '--color-surface-900',
      '--color-surface-950',
    ],
  },
  {
    title: 'Primary Scale',
    description: 'Primary blue scale used for actions, focus states, and key highlights.',
    tokens: [
      '--color-primary-50',
      '--color-primary-100',
      '--color-primary-200',
      '--color-primary-300',
      '--color-primary-400',
      '--color-primary-500',
      '--color-primary-600',
      '--color-primary-700',
      '--color-primary-800',
      '--color-primary-900',
      '--color-primary-950',
    ],
  },
  {
    title: 'Brand Scale',
    description: 'Brand red scale used for identity surfaces, logos, and brand accents.',
    tokens: [
      '--color-brand-50',
      '--color-brand-100',
      '--color-brand-200',
      '--color-brand-300',
      '--color-brand-400',
      '--color-brand-500',
      '--color-brand-600',
      '--color-brand-700',
      '--color-brand-800',
      '--color-brand-900',
      '--color-brand-950',
    ],
  },
  {
    title: 'Success Scale',
    description: 'Success tokens for positive confirmations and validation states.',
    tokens: [
      '--color-success-50',
      '--color-success-100',
      '--color-success-500',
      '--color-success-600',
      '--color-success-700',
    ],
  },
  {
    title: 'Warning Scale',
    description: 'Warning tokens for cautionary states and attention cues.',
    tokens: [
      '--color-warning-50',
      '--color-warning-100',
      '--color-warning-500',
      '--color-warning-600',
      '--color-warning-700',
    ],
  },
  {
    title: 'Error Scale',
    description: 'System error tokens distinct from brand/destructive palette.',
    tokens: [
      '--color-error-50',
      '--color-error-100',
      '--color-error-500',
      '--color-error-600',
      '--color-error-700',
    ],
  },
  {
    title: 'Info Scale',
    description: 'Informational blue tokens for notices and low-risk feedback.',
    tokens: [
      '--color-info-50',
      '--color-info-100',
      '--color-info-500',
      '--color-info-600',
      '--color-info-700',
    ],
  },
  {
    title: 'Destructive Scale',
    description: 'Destructive action scale used for dangerous/irreversible user actions.',
    tokens: [
      '--color-destructive-50',
      '--color-destructive-100',
      '--color-destructive-200',
      '--color-destructive-300',
      '--color-destructive-400',
      '--color-destructive-500',
      '--color-destructive-600',
      '--color-destructive-700',
      '--color-destructive-800',
      '--color-destructive-900',
      '--color-destructive-950',
    ],
  },
];

const allTokens = [...semanticColors, ...colorScaleGroups.flatMap((group) => group.tokens)];

function hexToRgb(hex: string) {
  const normalized = hex.replace('#', '');
  const full =
    normalized.length === 3
      ? normalized
          .split('')
          .map((c) => `${c}${c}`)
          .join('')
      : normalized;
  const value = Number.parseInt(full, 16);
  return {
    r: (value >> 16) & 255,
    g: (value >> 8) & 255,
    b: value & 255,
  };
}

function parseColor(input: string) {
  const color = input.trim().toLowerCase();
  if (color === 'white') return { r: 255, g: 255, b: 255 };
  if (color === 'black') return { r: 0, g: 0, b: 0 };
  if (color.startsWith('#')) return hexToRgb(color);
  const rgbMatch = color.match(/rgb\(([^)]+)\)/);
  if (rgbMatch) {
    const channels = rgbMatch[1];
    if (!channels) return null;
    const parts = channels.split(',').map((part) => Number.parseFloat(part.trim()));
    if (
      parts.length < 3 ||
      Number.isNaN(parts[0]) ||
      Number.isNaN(parts[1]) ||
      Number.isNaN(parts[2])
    ) {
      return null;
    }
    const [r, g, b] = parts as [number, number, number];
    return { r, g, b };
  }
  return null;
}

function relativeLuminance({ r, g, b }: { r: number; g: number; b: number }) {
  const toLinear = (channel: number) => {
    const srgb = channel / 255;
    return srgb <= 0.03928 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
  };
  const R = toLinear(r);
  const G = toLinear(g);
  const B = toLinear(b);
  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
}

function contrastRatio(foreground: string, background: string) {
  const fg = parseColor(foreground);
  const bg = parseColor(background);
  if (!fg || !bg) return null;
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function ColorsPage() {
  const [query, setQuery] = useState('');
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  const tokenValues = useMemo(() => {
    if (typeof window === 'undefined') {
      return new Map<string, string>();
    }
    const styles = getComputedStyle(document.documentElement);
    const values = new Map<string, string>();
    for (const token of allTokens) {
      values.set(token, styles.getPropertyValue(token).trim());
    }
    return values;
  }, []);

  const filteredSemantic = useMemo(
    () => semanticColors.filter((token) => token.toLowerCase().includes(query.toLowerCase())),
    [query]
  );

  const filteredScaleGroups = useMemo(
    () =>
      colorScaleGroups
        .map((group) => ({
          ...group,
          tokens: group.tokens.filter((token) => token.toLowerCase().includes(query.toLowerCase())),
        }))
        .filter((group) => group.tokens.length > 0),
    [query]
  );

  const handleCopy = async (token: string) => {
    try {
      await navigator.clipboard.writeText(token);
      setCopiedToken(token);
      window.setTimeout(() => setCopiedToken(null), 1200);
    } catch {
      setCopiedToken(null);
    }
  };

  return (
    <div className="space-y-8 p-6">
      <section className="max-w-md">
        <label htmlFor="token-search" className="mb-2 block text-sm font-medium text-surface-900">
          Search tokens
        </label>
        <input
          id="token-search"
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground"
          placeholder="e.g. --color-primary or --color-border"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </section>

      <section className="space-y-4">
        <h2 className="mb-2 text-2xl font-semibold text-surface-900">Semantic Colors</h2>
        <p className="mb-4 text-sm text-surface-700">
          Use semantic color tokens in components to keep visual language consistent.
        </p>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-5">
          {filteredSemantic.map((token) => {
            const tokenValue = tokenValues.get(token) ?? 'n/a';
            const ratio = contrastRatio(
              tokenValue,
              tokenValues.get('--color-background') ?? '#ffffff'
            );
            const meetsAA = ratio !== null && ratio >= 4.5;
            return (
              <div key={token} className="rounded-md border border-border bg-white p-3">
                <div
                  className="mb-2 h-12 w-full rounded border border-border"
                  style={{ backgroundColor: `var(${token})` } as CSSProperties}
                />
                <div className="space-y-1">
                  <p className="font-mono text-xs text-surface-800">{token}</p>
                  <p className="font-mono text-[11px] text-surface-600">{tokenValue}</p>
                  <p className={`text-[11px] ${meetsAA ? 'text-success-700' : 'text-warning-700'}`}>
                    {ratio === null
                      ? 'Contrast: n/a'
                      : `Contrast: ${ratio.toFixed(2)} (${meetsAA ? 'AA' : 'Low'})`}
                  </p>
                  <button
                    type="button"
                    className="rounded border border-border px-2 py-1 text-[11px] text-surface-800 hover:bg-surface-50"
                    onClick={() => handleCopy(token)}
                  >
                    {copiedToken === token ? 'Copied' : 'Copy var'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {filteredScaleGroups.map((group) => (
        <section key={group.title}>
          <h2 className="mb-2 text-2xl font-semibold text-surface-900">{group.title}</h2>
          <p className="mb-4 text-sm text-surface-700">{group.description}</p>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-6">
            {group.tokens.map((token) => (
              <div key={token} className="rounded-md border border-border bg-white p-3">
                <div
                  className="mb-2 h-12 w-full rounded border border-border"
                  style={{ backgroundColor: `var(${token})` } as CSSProperties}
                />
                <div className="space-y-1">
                  <p className="font-mono text-xs text-surface-800">{token}</p>
                  <p className="font-mono text-[11px] text-surface-600">{tokenValues.get(token)}</p>
                  <button
                    type="button"
                    className="rounded border border-border px-2 py-1 text-[11px] text-surface-800 hover:bg-surface-50"
                    onClick={() => handleCopy(token)}
                  >
                    {copiedToken === token ? 'Copied' : 'Copy var'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

const meta = {
  title: 'Foundations/Colors',
  component: ColorsPage,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Color tokens for semantic UI intent and scalable color usage across products.',
      },
    },
  },
} satisfies Meta<typeof ColorsPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Colors: Story = {};
