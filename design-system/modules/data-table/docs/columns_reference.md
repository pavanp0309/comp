# DataTable Column Reference


### Hidden numeric column

```ts
{ key: 'id', label: 'Hidden ID', type: 'number', hidden: true }
```

Use when a row field should exist in the dataset but should not render as a visible column.

### Actions column

```ts
{
  key: 'actions',
  label: 'Actions',
  type: 'string',
  sortable: false,
  filterable: false,
  width: 180,
}
```

Use with a `customRenderers.actions` entry to render row-level action buttons.

## Text Columns

### Plain text

```ts
{ key: 'name', label: 'Text', type: 'string', sortable: true }
```

### Editable text

```ts
{
  key: 'vehicle',
  label: 'Text',
  type: 'string',
  sortable: true,
    edit: {
    type: 'text',
    validation: [{ kind: 'required', message: 'Text is required' }],
  },
}
```

### Editable email with `inputProps`

```ts
{
  key: 'email',
  label: 'Email',
  type: 'string',
  sortable: true,
    edit: {
    type: 'email',
    validation: [
      { kind: 'required', message: 'Email is required' },
      { kind: 'email', message: 'Enter a valid email address' },
    ],
    inputProps: {
      placeholder: 'name@example.com',
      maxLength: 80,
    },
  },
}
```

### Editable text with conditional `edit.disabled`

```ts
{
  key: 'vehicle',
  label: 'Text',
  type: 'string',
    edit: {
    type: 'text',
    disabled: (row) => row.original.id === 3,
  },
}
```

### Text with route link

```ts
{
  key: 'name',
  label: 'Text (Route)',
  type: 'string',
  sortable: true,
  route: '/layout/resellers/{id}',
}
```

### Text with custom class

```ts
{
  key: 'staffCode',
  label: 'Text (className)',
  type: 'string',
  sortable: true,
  options: { className: 'font-mono text-xs text-subtle' },
}
```

### Text with single icon

```ts
{
  key: 'email',
  label: 'Text (Single Icon)',
  type: 'string',
  sortable: true,
  options: { icon: 'Mail', iconClassName: 'text-dim' },
}
```

### Text with formatter

```ts
{
  key: 'name',
  label: 'Text (Formatter)',
  type: 'string',
  // options: { formatter: (v) => v.toUpperCase() },
}
```

The showcase keeps the formatter example intentionally simple, with the formatter call commented as a pattern.

## Number, Currency, Percentage, File Size, and Boolean

### Number with suffix

```ts
{
  key: 'mileage',
  label: 'Number (Suffix)',
  type: 'number',
  sortable: true,
  options: { suffix: ' mi' },
}
```

### Number with custom renderer

```ts
{
  key: 'downloads',
  label: 'Number (Custom Renderer)',
  type: 'number',
  sortable: true,
}
```

Shown with a custom renderer in `datatable.tsx` that adds an inline progress bar and formatted count.

### Right-aligned currency

```ts
{
  key: 'price',
  label: 'Currency',
  type: 'currency',
  sortable: true,
  align: 'right',
  options: { decimals: 1 },
}
```

### Percentage

```ts
{
  key: 'dealerDiscount',
  label: 'Percentage',
  type: 'percentage',
  sortable: true,
  options: { decimals: 1 },
}
```

### File size

```ts
{
  key: 'brochureSize',
  label: 'File Size',
  type: 'filesize',
  sortable: true,
  options: { decimals: 1 },
}
```

### Boolean

```ts
{ key: 'certified', label: 'Boolean', type: 'boolean', sortable: true }
```

## Badge Columns

### Badge variants

```ts
{
  key: 'listingStatus',
  label: 'Badge (Variants)',
  type: 'badge',
  sortable: true,
    edit: {
    type: 'select',
    options: [
      { label: 'Available', value: 'available' },
      { label: 'Reserved', value: 'reserved' },
      { label: 'Sold', value: 'sold' },
      { label: 'Incoming', value: 'incoming' },
      { label: 'On Hold', value: 'on-hold' },
    ],
  },
  options: {
    badges: {
      available: 'success',
      reserved: 'warning',
      sold: 'error',
      incoming: 'info',
      'on-hold': 'secondary',
    },
    uppercase: true,
  },
}
```

### Badge custom styles

```ts
{
  key: 'condition',
  label: 'Badge (Custom Styles)',
  type: 'badge',
  sortable: true,
  options: {
    badgeStyles: {
      excellent: {
        label: 'Excellent',
        className: 'bg-emerald-100 text-emerald-700 font-semibold',
      },
      good: { label: 'Good', className: 'bg-blue-100 text-blue-700' },
      fair: { label: 'Fair', className: 'bg-yellow-100 text-yellow-700' },
      poor: { label: 'Poor', className: 'bg-red-100 text-destructive' },
    },
  },
}
```

## Color Columns

### Raw color value

```ts
{
  key: 'exteriorHex',
  label: 'Color (Raw Value)',
  type: 'color',
  options: { showLabel: true },
}
```

### Mapped color

```ts
{
  key: 'exteriorName',
  label: 'Color (Mapped)',
  type: 'color',
  options: {
    showLabel: true,
    colors: {
      obsidian: '#1e293b',
      red: '#dc2626',
      white: '#f5f5f5',
      green: '#15803d',
      blue: '#2563eb',
      bronze: '#92400e',
    },
  },
}
```

## Date Columns

### Short date

```ts
{
  key: 'serviceDate',
  label: 'Date (Short)',
  type: 'date',
  sortable: true,
  options: { format: 'short' },
}
```

### Long date

```ts
{ key: 'serviceDate', label: 'Date (Long)', type: 'date', options: { format: 'long' } }
```

### Relative date

```ts
{
  key: 'serviceDate',
  label: 'Date (Relative)',
  type: 'date',
  options: { format: 'relative' },
}
```

### Datetime

```ts
{
  key: 'serviceDate',
  label: 'Date (Datetime)',
  type: 'date',
  options: { format: 'datetime' },
}
```

### Custom date format

```ts
{
  key: 'serviceDate',
  label: 'Date (Custom)',
  type: 'date',
  options: { format: 'custom', customFormat: 'DD/MM/YYYY' },
}
```

## Icon-Based String Columns

### Icon only

```ts
{
  key: 'certified',
  label: 'Icons (Icon Only)',
  type: 'string',
  sortable: true,
  width: 100,
  align: 'center',
  options: {
    icons: {
      true: { icon: 'Check', className: 'text-success' },
      false: { icon: 'X', className: 'text-destructive' },
    },
    showText: false,
    iconSize: 14,
  },
}
```

### Icons with labels

```ts
{
  key: 'serviceState',
  label: 'Icons (With Labels)',
  type: 'string',
  sortable: true,
  options: {
    icons: {
      completed: { icon: 'CheckCircle2', className: 'text-success', label: 'Done' },
      scheduled: { icon: 'CalendarClock', className: 'text-blue-500', label: 'Scheduled' },
      delayed: { icon: 'TriangleAlert', className: 'text-warning-600', label: 'Delayed' },
      'in-progress': {
        icon: 'LoaderCircle',
        className: 'text-primary-500',
        label: 'In Progress',
      },
    },
    iconSize: 16,
  },
}
```

### Per-value icons

```ts
{
  key: 'department',
  label: 'Icons (Per Value)',
  type: 'string',
  sortable: true,
  options: {
    icons: {
      Sales: { icon: 'HandCoins', className: 'text-emerald-600', label: 'Sales' },
      Finance: { icon: 'BadgeDollarSign', className: 'text-blue-500', label: 'Finance' },
      Service: { icon: 'Wrench', className: 'text-orange-500', label: 'Service' },
      Inventory: { icon: 'ClipboardList', className: 'text-violet-500', label: 'Inventory' },
      Marketing: { icon: 'Megaphone', className: 'text-pink-500', label: 'Marketing' },
    },
    iconSize: 15,
  },
}
```

### Centered icon-only availability

```ts
{
  key: 'availability',
  label: 'Icons (Centered)',
  type: 'string',
  sortable: true,
  align: 'center',
  options: {
    icons: {
      online: { icon: 'CircleCheckBig', className: 'text-success' },
      busy: { icon: 'Clock3', className: 'text-warning-600' },
      offline: { icon: 'CircleOff', className: 'text-subtle' },
    },
    showText: false,
    iconSize: 16,
  },
}
```

## Image Columns

### Image with fallback

```ts
{
  key: 'avatar',
  label: 'Image',
  type: 'image',
  width: 56,
  options: { size: 'sm', fallbackText: 'Staff' },
}
```

