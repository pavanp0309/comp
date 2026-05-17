import type { ColumnSchema } from '@d4ai/x1compoenents/data-table';

export interface AssetRow {
  id: string;
  actions: string;
  name: string;
  assetType: string;
  status: string;
  department: string;
  brandColor: string;
  owner: string;
  ownerRole: string;
  isPublic: boolean;
  completeness: number;
  fileSize: number;
  licensePrice: number;
  downloads: number;
  createdAtRelative: string;
  createdAtShort: string;
  createdAtLong: string;
  createdAtDatetime: string;
  profileSlug: string;
  coverUrl: string | undefined;
}

export const assets: AssetRow[] = [
  {
    id: 'AST-001',
    actions: 'row-actions',
    name: 'Brand Guidelines 2024',
    assetType: 'document',
    status: 'active',
    department: 'design',
    brandColor: '#6366f1',
    owner: 'Alice Chen',
    ownerRole: 'designer',
    isPublic: true,
    completeness: 100,
    fileSize: 4_194_304,
    licensePrice: 299.0,
    downloads: 342,
    createdAtRelative: '2026-04-20T10:00:00Z',
    createdAtShort: '2026-04-20T10:00:00Z',
    createdAtLong: '2026-04-20T10:00:00Z',
    createdAtDatetime: '2026-04-20T10:00:00Z',
    profileSlug: 'alice-chen',
    coverUrl: 'https://picsum.photos/seed/ast001/64/64',
  },
  {
    id: 'AST-002',
    actions: 'row-actions',
    name: 'Product Demo Reel Q1',
    assetType: 'video',
    status: 'pending',
    department: 'marketing',
    brandColor: '#f59e0b',
    owner: 'Ben Patel',
    ownerRole: 'manager',
    isPublic: true,
    completeness: 88,
    fileSize: 524_288_000,
    licensePrice: 149.99,
    downloads: 91,
    createdAtRelative: '2026-04-17T08:30:00Z',
    createdAtShort: '2026-04-17T08:30:00Z',
    createdAtLong: '2026-04-17T08:30:00Z',
    createdAtDatetime: '2026-04-17T08:30:00Z',
    profileSlug: 'ben-patel',
    coverUrl: 'https://picsum.photos/seed/ast002/64/64',
  },
  {
    id: 'AST-003',
    actions: 'row-actions',
    name: 'Icon Set – Outline 24px',
    assetType: 'image',
    status: 'active',
    department: 'design',
    brandColor: '#10b981',
    owner: 'Clara Doe',
    ownerRole: 'designer',
    isPublic: false,
    completeness: 100,
    fileSize: 524_288,
    licensePrice: 49.99,
    downloads: 615,
    createdAtRelative: '2026-03-12T14:00:00Z',
    createdAtShort: '2026-03-12T14:00:00Z',
    createdAtLong: '2026-03-12T14:00:00Z',
    createdAtDatetime: '2026-03-12T14:00:00Z',
    profileSlug: 'clara-doe',
    coverUrl: 'https://picsum.photos/seed/ast003/64/64',
  },
  {
    id: 'AST-004',
    actions: 'row-actions',
    name: 'UI Sound Effects Pack',
    assetType: 'audio',
    status: 'rejected',
    department: 'engineering',
    brandColor: '#8b5cf6',
    owner: 'Dan Kim',
    ownerRole: 'developer',
    isPublic: false,
    completeness: 72,
    fileSize: 52_428_800,
    licensePrice: 19.99,
    downloads: 0,
    createdAtRelative: '2026-04-21T09:15:00Z',
    createdAtShort: '2026-04-21T09:15:00Z',
    createdAtLong: '2026-04-21T09:15:00Z',
    createdAtDatetime: '2026-04-21T09:15:00Z',
    profileSlug: 'dan-kim',
    coverUrl: undefined,
  },
  {
    id: 'AST-005',
    actions: 'row-actions',
    name: 'Legal Templates Bundle',
    assetType: 'archive',
    status: 'archived',
    department: 'legal',
    brandColor: '#64748b',
    owner: 'Eve Russo',
    ownerRole: 'admin',
    isPublic: false,
    completeness: 95,
    fileSize: 2_097_152,
    licensePrice: 0,
    downloads: 28,
    createdAtRelative: '2025-07-14T11:00:00Z',
    createdAtShort: '2025-07-14T11:00:00Z',
    createdAtLong: '2025-07-14T11:00:00Z',
    createdAtDatetime: '2025-07-14T11:00:00Z',
    profileSlug: 'eve-russo',
    coverUrl: undefined,
  },
];

export const assetColumns: ColumnSchema[] = [
  // ── string ──────────────────────────────────────────────────────────────────

  {
    key: 'actions',
    label: 'Actions',
    type: 'string',
    sortable: false,
    filterable: false,
    align: 'right',
    width: 180,
  },
  {
    // string + className — applies the class to the rendered <span>
    // Other options: formatter: (v) => string, prefix, suffix
    key: 'id',
    label: 'Asset ID (className)',
    type: 'string',
    sortable: false,
    filterable: false,
    options: {
      className: 'font-mono text-xs text-subtle',
      // prefix: '#',
      // formatter: (v) => v.toUpperCase(),
    },
  },
  {
    // string + plain text + editable text editor
    // editor.type: 'text' | 'number' | 'email' | 'tel' | 'url' | 'date' | 'datetime-local' | 'select' | 'boolean' | 'textarea'
    // editor.validation: same ValidationRuleInput as the form module
    key: 'name',
    label: 'Name (editable)',
    type: 'string',
    sortable: true,
    filterable: true,
    edit: {
      type: 'text',
      validation: [{ kind: 'required', message: 'Name is required' }],
    },
  },
  {
    // string + icon — single Lucide icon name prepended to the text value
    // options.iconSize / iconClassName: control icon rendering
    key: 'owner',
    label: 'Owner (icon)',
    type: 'string',
    sortable: true,
    filterable: true,
    options: {
      icon: 'User',
      // iconSize: 16,
      // iconClassName: 'text-subtle',
    },
  },
  {
    // string + icons (per-value map) — each value key resolves to its own icon
    // options.icons: Record<value, iconName | { icon, className?, label? }>
    // showText: false — icon-only mode (hides the text label beside the icon)
    key: 'ownerRole',
    label: 'Role (icons)',
    type: 'string',
    sortable: true,
    filterable: true,
    options: {
      icons: {
        admin: { icon: 'ShieldCheck', className: 'text-error-600', label: 'Admin' },
        manager: { icon: 'Star', className: 'text-warning-500', label: 'Manager' },
        designer: { icon: 'Palette', className: 'text-purple-500', label: 'Designer' },
        developer: { icon: 'Code2', className: 'text-blue-500', label: 'Developer' },
        viewer: { icon: 'Eye', className: 'text-subtle', label: 'Viewer' },
      },
      // showText: false,
    },
  },
  {
    // string + route — wraps the cell value in <a href="...">
    // {fieldName} placeholders are resolved from the row object at render time
    key: 'profileSlug',
    label: 'Profile (route)',
    type: 'string',
    sortable: false,
    route: '/profiles/{profileSlug}',
    options: {
      // prefix: '@',
    },
  },

  // ── badge ────────────────────────────────────────────────────────────────────

  {
    // badge + badges (semantic variants) — maps each value to a Badge component variant
    // Available variants: 'default' | 'secondary' | 'success' | 'error' | 'warning' | 'info'
    // Use 'badges' (semantic) rather than 'badgeStyles' (custom Tailwind classes) —
    // Tailwind's content scanner cannot detect dynamically-constructed class strings
    // in data files, so 'badgeStyles' classes are silently stripped from the CSS bundle.
    key: 'assetType',
    label: 'Asset Type (badge)',
    type: 'badge',
    sortable: true,
    filterable: true,
    options: {
      badges: {
        document: 'info',
        video: 'warning',
        image: 'success',
        audio: 'secondary',
        archive: 'default',
      },
      // uppercase: true,
    },
  },
  {
    // badge + badges (semantic variants) — same pattern, different value set
    key: 'status',
    label: 'Status (badge)',
    type: 'badge',
    sortable: true,
    filterable: true,
    options: {
      badges: {
        active: 'success',
        pending: 'warning',
        archived: 'default',
        rejected: 'error',
      },
    },
  },

  // ── color ────────────────────────────────────────────────────────────────────

  {
    // color + colorMap — named value keys map to Tailwind bg-* classes
    // options.showLabel: false — swatch only, no text label
    key: 'department',
    label: 'Department (colorMap)',
    type: 'color',
    sortable: false,
    filterable: true,
    options: {
      colors: {
        design: 'bg-purple-400',
        engineering: 'bg-blue-400',
        marketing: 'bg-orange-400',
        legal: 'bg-gray-400',
        hr: 'bg-green-400',
      },
      showLabel: true,
    },
  },
  {
    // color + raw CSS value — value is a CSS color string (#rrggbb · rgb() · hsl())
    // No colorMap needed; swatch rendered with style={{ backgroundColor: value }}
    key: 'brandColor',
    label: 'Brand Color (hex)',
    type: 'color',
    sortable: false,
    options: { showLabel: true },
  },

  // ── boolean ──────────────────────────────────────────────────────────────────

  {
    // boolean — renders ✓ (true) or ✗ (false)
    // options.className: applies to the symbol span
    key: 'isPublic',
    label: 'Public (boolean)',
    type: 'boolean',
    sortable: true,
    filterable: true,
    align: 'center',
  },

  // ── number ───────────────────────────────────────────────────────────────────

  {
    // number — formatted with toLocaleString()
    // options.prefix / suffix: prepended/appended strings
    // options.className: applies to the MonoTextCell span
    key: 'downloads',
    label: 'Downloads (number)',
    type: 'number',
    sortable: true,
    filterable: true,
    align: 'right',
    options: {
      // suffix: ' dl',
      // prefix: '',
      // className: 'font-mono text-sm',
    },
  },

  // ── percentage ───────────────────────────────────────────────────────────────

  {
    // percentage — value is 0–100, rendered as "88.0%"
    // options.decimals: decimal places (default 0)
    key: 'completeness',
    label: 'Completeness (%)',
    type: 'percentage',
    sortable: true,
    filterable: true,
    align: 'right',
    options: {
      decimals: 1,
      // className: 'text-sm font-semibold',
    },
  },

  // ── filesize ─────────────────────────────────────────────────────────────────

  {
    // filesize — value is bytes, auto-converted to KB / MB / GB / TB etc.
    // options.decimals: decimal places in output (default 2)
    key: 'fileSize',
    label: 'File Size (bytes)',
    type: 'filesize',
    sortable: true,
    filterable: true,
    align: 'right',
    options: {
      decimals: 1,
    },
  },

  // ── currency ─────────────────────────────────────────────────────────────────

  {
    // currency — value is a number, formatted via Intl.NumberFormat (USD → $X.XX)
    // options.decimals: overrides minimumFractionDigits + maximumFractionDigits (default 2)
    key: 'licensePrice',
    label: 'License Price (USD)',
    type: 'currency',
    sortable: true,
    filterable: true,
    align: 'right',
    options: {
      decimals: 2,
    },
  },

  // ── date × 4 formats ─────────────────────────────────────────────────────────
  // All four columns hold the same ISO date string — only options.format differs.
  // format options:
  //   'relative'  → "2 days ago" / "just now" / "3 months ago"
  //   'short'     → locale date string  "4/20/2026"
  //   'long'      → full month name     "April 20, 2026"
  //   'datetime'  → full timestamp      "2026-04-20 10:00:00"

  {
    key: 'createdAtRelative',
    label: 'Added (relative)',
    type: 'date',
    sortable: true,
    filterable: true,
    options: { format: 'relative' },
  },
  {
    key: 'createdAtShort',
    label: 'Added (short)',
    type: 'date',
    sortable: false,
    filterable: false,
    options: { format: 'short' },
  },
  {
    key: 'createdAtLong',
    label: 'Added (long)',
    type: 'date',
    sortable: false,
    filterable: false,
    options: { format: 'long' },
  },
  {
    key: 'createdAtDatetime',
    label: 'Added (datetime)',
    type: 'date',
    sortable: false,
    filterable: false,
    options: { format: 'datetime' },
  },

  // ── image ────────────────────────────────────────────────────────────────────

  {
    // image — value is an image URL string (or undefined for fallback)
    // options.size: 'sm' | 'md' | 'lg' — controls thumbnail container dimensions
    // options.fallbackText: shown inside placeholder when src is falsy
    key: 'coverUrl',
    label: 'Cover (image)',
    type: 'image',
    sortable: false,
    filterable: false,
    options: {
      size: 'sm',
      fallbackText: 'No preview',
    },
  },
];
