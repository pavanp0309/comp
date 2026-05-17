# How to Add a New Column Type

The column type system lives entirely inside `modules/data-table/columns/`. There are four files to touch in order.

---

## Step 1 — Declare the type and its options

**File:** `columns/metadata.ts`

Add the new type string to the `ColumnSchema` type union:

```ts
type: 'string' | 'number' | 'badge' | 'date' | ... | 'rating';
```

If your type needs rendering options (e.g. `max`, `color`), add an entry to `ColumnRenderOptions`:

```ts
export interface ColumnRenderOptions {
  // ... existing entries
  max?: number;       // for 'rating'
  color?: string;
}
```

---

## Step 2 — Add a cell renderer component (if needed)

**File:** `columns/cellRenderers.tsx`

Only add a component here if your type needs a non-trivial visual structure. Simple types can render inline in Step 3.

```tsx
export function RatingCell({ value, max = 5 }: { value: number; max?: number }) {
  return (
    <span>
      {'★'.repeat(value)}{'☆'.repeat(max - value)}
    </span>
  );
}
```

Existing components (`BadgeCell`, `DateCell`, `ImageCell`, etc.) are the reference pattern.

---

## Step 3 — Write a renderer factory and wire it in

**File:** `columns/generateFromSchema.tsx`

**a) Add a renderer factory function** alongside the existing `createBadgeRenderer`, `createDateRenderer`, etc.:

```ts
function createRatingRenderer(options: ColumnRenderOptions) {
  return ({ getValue }: CellContext<unknown, unknown>) => {
    const value = Number(getValue());
    return <RatingCell value={value} max={options.max} />;
  };
}
```

**b) Add a case to `createCellRenderer`** — this is the master dispatcher that routes `col.type` to the correct factory:

```ts
case 'rating':
  return createRatingRenderer(options);
```

**c) Add a case to `mapTypeToFilterType`** — this tells the filter UI what kind of filter control to show:

```ts
case 'rating':
  return 'number';
```

Valid filter types are: `'string'` `'number'` `'date'` `'boolean'` `'enum'`.

---

## Step 4 — Add a factory function (optional)

**File:** `columns/dataColumns.tsx`

If you want consumers to build this column type imperatively (instead of via schema), add a typed factory function alongside `createDateColumn`, `createBadgeColumn`, etc.:

```ts
export function createRatingColumn<TData>(options: {
  accessor: keyof TData;
  header: string;
  max?: number;
}): ColumnDef<TData> {
  return {
    accessorKey: options.accessor as string,
    header: options.header,
    cell: createRatingRenderer({ max: options.max }),
  };
}
```

---

## How the chain connects

```
ColumnSchema { type: 'rating', options: { max: 5 } }
        ↓
generateColumnsFromMetadata()
        ↓  calls
createCellRenderer(col)       ← dispatches on col.type
        ↓  calls
createRatingRenderer(options) ← returns a render function
        ↓  at render time calls
<RatingCell value={...} />
```

---

## Checklist

| # | File | What to do |
| :- | :--- | :--- |
| 1 | `columns/metadata.ts` | Add type to union; add options fields if needed |
| 2 | `columns/cellRenderers.tsx` | Add a cell component (only if visually non-trivial) |
| 3 | `columns/generateFromSchema.tsx` | Add renderer factory + wire into `createCellRenderer` + `mapTypeToFilterType` |
| 4 | `columns/dataColumns.tsx` | Add typed factory function (optional, for imperative usage) |
