# DataTable Architecture & Code Flow Walkthrough

Welcome to the `data-table` module! If you are a new developer joining the project, this guide will take you step-by-step through how this complex component works.

We built this table around **TanStack Table (v8)**, but we've added a lot of advanced features on top: persistence (saving your column layout/filters), advanced filtering, saved "views", and a strict layered architecture to keep everything maintainable.

---

## 1. Where to Start? The Layered Architecture

When tracing a feature or fixing a bug, ask yourself which layer it belongs to:

1.  **`ui/` (Presentation):** The "dumb" view layer. Renders the DOM based on state passed to it. (e.g., `DataTable.tsx`, `DataTableToolbar.tsx`, `DataTableContent.tsx`).
2.  **`runtime/` (Orchestration):** The "brain". It wires all the individual feature hooks together to produce a single, unified state object. (e.g., `useDataTableRuntime.ts`).
3.  **`features/` (Vertical Slices):** Self-contained domains like `columns`, `filters`, `views`, and `editing`. Each has its own Zustand store, hooks, and sometimes small UI components.
4.  **`table/` (TanStack Adapter):** The bridge to the underlying TanStack library. (e.g., `useTableInstance.ts`, `useTableSorting.ts`).
5.  **`columns/` (Factories):** Helpers to quickly generate column definitions (e.g., `createDateColumn`, `generateFromSchema`).
6.  **`infra/` (Infrastructure):** Cross-cutting concerns, mainly our custom `localStorage` persistence adapter (`storageAdapter.ts`, `debouncedPersist.ts`).

---

## 2. The Code Flow: Life of a Table Render

Let's trace what happens when `<DataTable data={myApiData} columns={myColumns} />` is rendered in an app.

### Step 1: Hydration Check (`ui/DataTable.tsx`)
Before rendering anything, the root component checks `arePersistenceStoresHydrated()`. Because we use `localStorage` to save column widths, filters, etc., we must wait for Zustand to load this data from disk. If we don't wait, the user will see a "flash" of the default layout before it snaps to their saved layout.

### Step 2: The Brain Takes Over (`runtime/DataTableRuntimeProvider.tsx` & `useDataTableRuntime.ts`)
Once hydrated, the provider calls `useDataTableRuntime`. This is a massive hook, but it delegates to smaller hooks:
*   It normalizes the input data (`normalizeTableInput`).
*   It figures out the final columns (`useColumnFactory`), mixing auto-generated columns with user overrides.
*   It wires up the layout state (`useColumnManager`)—visibility, order, sizing.
*   It wires up TanStack's core state (`useTableSorting`, `useTableFiltering`, `useTablePagination`).
*   **Crucial:** It runs `useViewCoordinator`. If the user has a "Saved View" active (e.g., "My Open Tasks"), this hook synchronizes the view's saved state down into the table's active sorting/filtering/column state.

Finally, `useDataTableRuntime` gathers all this into a massive `DataTableState` object.

### Step 3: The TanStack Bridge (`runtime/DataTableEngine.tsx` & `table/useTableInstance.ts`)
The Bridge takes the raw state from Step 2 and passes it to `useTableInstance`.
*   `useTableInstance` is where we finally call TanStack's `useReactTable()`.
*   **Important detail here:** Notice how `getCoreRowModel()`, `getSortedRowModel()`, etc., are memoized outside the main `tableOptions` in `useTableInstance`. This ensures TanStack doesn't recalculate everything on every render.
*   The Bridge also calculates display strings like `"Showing 1-10 of 50"`.

### Step 4: The Shell Renders (`ui/DataTable/DataTableShell.tsx`)
Now we have a fully prepared TanStack `table` instance and our aggregated feature state. The Shell distributes this down:
*   `<DataTableTitleArea />`: Just text.
*   `<DataTableToolbar />`: Receives complex config. It renders the search bar, the Views dropdown, Filter presets, and the Column Manager popover.
*   `<DataTableContent />`: This renders the active filter chips and the actual `<table>` tag.
*   `<DataTableModals />`: Hidden dialogs for saving views/presets.

---

## 3. Deep Dive into Features (`features/`)

Each folder in `features/` follows a pattern: `hooks/`, `store/`, `components/`.

### Columns (`features/columns/`)
*   **Store:** `columnStore.ts` saves `ColumnLayout` (visibility, sizing, order) per `tableId`.
*   **Hooks:** `useColumnManager.ts` manages combining the base columns with the user's saved layout.

### Filters (`features/filters/`)
*   We support complex multi-column filtering.
*   **Store:** Saves `FilterPresets` (saved groups of filters).
*   **Hooks:** `useActiveFilters.ts` manages the currently active list of `FilterRule` objects.
*   **Fns:** `smartFilterFn.ts` is our custom TanStack filter function that handles dates, numbers, arrays, and strings intelligently.

### Views (`features/views/`)
*   A View is a snapshot of *all* table state (columns, filters, sorting).
*   **Hooks:** `useViewCoordinator.ts` is complex. It listens for changes to the table. If you are on "View A" and you change a sort order, it detects that the table has "unsaved changes" relative to View A.

### Editing (`features/editing/`)
*   Supports inline cell editing.
*   **Hooks:** `useInlineEditingBridge.ts` takes the base columns and wraps their renderers in an `EditableCell` component if editing is enabled.

---

## 4. The Infrastructure & Persistence

Look at `infra/persistence/debouncedPersist.ts`.

Because resizing a column fires hundreds of state updates per second, we cannot write to `localStorage` synchronously (it blocks the main thread). We wrote a custom Zustand middleware that debounces writes by 300ms. All feature stores use this.

---

## 5. `SimpleDataTable` vs. `DataTable`

You will notice `ui/SimpleDataTable`.

*   **`DataTable`**: Heavy, fully-featured, uses Context, requires a `tableId` for persistence, supports views/column managers.
*   **`SimpleDataTable`**: A lightweight alternative in a single file (`SimpleDataTable.tsx`). It has hardcoded local state for just Search, Sorting, and Pagination. No persistence. No features. Use this for simple admin lists.

---

## 6. How to Add a New Feature

If you need to add, say, a "Row Grouping" feature:
1.  **Types:** Add grouping options to `DataTableConfig` in `types/table.ts`.
2.  **Feature Slice:** Create `features/grouping/`. Add a store if it needs persistence, and hooks to manage the state.
3.  **Runtime:** Wire your new hook into `useDataTableRuntime.ts`. Pass the grouping state to TanStack.
4.  **UI:** Update `DataTableToolbar.tsx` or `DataTableContent.tsx` to render the UI controls, consuming the state exposed by the runtime. **Do not put business logic in the UI components.**

---

## 7. Complete File Directory

A 100% exhaustive reference of every file and its specific responsibility.

### Core Orchestration (`/runtime` & `/table`)
These files form the "Engine" that powers the table logic and connects TanStack Table to our UI.

| File | Responsibility |
| :--- | :--- |
| `runtime/useDataTableRuntime.ts` | **The Brain.** Orchestrates features (Columns, Views, Filtering) and feeds them into the engine. |
| `runtime/DataTableEngine.tsx` | **The Engine.** Instantiates `useReactTable` and provides the table context. |
| `runtime/DataTableRuntimeProvider.tsx` | **The Context.** Holds the runtime state shared across all components. |
| `table/useTableInstance.ts` | Handles the raw TanStack `table` instance creation. |
| `table/useTableSorting.ts` | Logic engine for sorting columns. |
| `table/useTableFiltering.ts` | Logic engine for global and column filters. |
| `table/useTablePagination.ts` | Logic engine for paging and row counts. |
| `table/usePaginationFilterSync.ts` | Reset page index to 0 when filters change. |

### Feature Slices (`/features`)
Modular domains that add specific capabilities to the table.

#### Columns Feature (`/features/columns`)
| File | Responsibility |
| :--- | :--- |
| `hooks/useColumnManager.ts` | Manages visibility, order, and resizing actions. |
| `hooks/useColumnFactory.ts` | Transforms raw schemas into TanStack column definitions. |
| `hooks/useTableColumns.ts` | Connects column state to the persistent store. |
| `store/columnStore.ts` | Zustand store for saving column layouts to localStorage. |
| `components/ColumnManager/` | UI for the "Manage Columns" dropdown/modal. |

#### Views Feature (`/features/views`)
| File | Responsibility |
| :--- | :--- |
| `hooks/useViewCoordinator.ts` | Monitors table state and clears/sets active views based on current settings. |
| `hooks/useDataTableState.ts` | Collects current sorting/filtering/columns into a single "Snapshot" object. |
| `hooks/useDataTableEffects.ts` | Handles side effects (like reporting state changes to parent components). |
| `store/viewStore.ts` | Zustand store for managing Saved View presets. |
| `components/ViewsDropdown/` | UI for selecting and managing saved views. |
| `components/SaveViewModal/` | UI for naming and saving a new view preset. |

#### Editing Feature (`/features/editing`)
| File | Responsibility |
| :--- | :--- |
| `hooks/useTableEditing.ts` | Manages inline cell editing states. |
| `types.ts` | Defines `EditorConfig` and validation rules. |

### Infrastructure & Plumbing (`/infra` & `/hooks`)
The "invisible" code that handles storage, configuration, and coordination.

#### Persistence (`/infra/persistence` & `/hooks/persistence`)
| File | Responsibility |
| :--- | :--- |
| `infra/persistence/storageAdapter.ts` | Safe, SSR-guarded wrapper for `localStorage`. |
| `infra/persistence/storage.ts` | Type-safe helpers for simple data (Numbers/Strings). |
| `infra/persistence/debouncedPersist.ts` | Batches disk writes to keep the UI at 60fps. |
| `hooks/persistence/useSearchPersistence.ts` | Sticky search: remembers your search across refreshes. |
| `hooks/persistence/usePaginationPersistence.ts` | Sticky paging: remembers your page size choice. |
| `hooks/persistence/useColumnFiltersPersistence.ts` | Sticky filters: remembers active filters. |

#### Configuration (`/hooks/config`)
| File | Responsibility |
| :--- | :--- |
| `hooks/config/usePaginationConfig.ts` | Resolves pagination defaults vs. user overrides. |
| `hooks/config/useDataTableFeatureFlags.ts` | Decides which buttons (Export, Views, Search) to show based on config. |

### User Interface (`/ui`)

#### Table Primitives (`/ui/TablePrimitives`)
| File | Responsibility |
| :--- | :--- |
| `TableBody.tsx` | Performance-optimized row renderer with memoization. |
| `TableHeader.tsx` | Renders sortable/resizable headers. |
| `TableCell.tsx` | Individual cell container logic. |

#### Data Table Composition (`/ui/DataTable`)
| File | Responsibility |
| :--- | :--- |
| `DataTable.tsx` | The public component users import. |
| `DataTableShell.tsx` | The master layout (Toolbar + Table + Footer). |
| `DataTableToolbar.tsx` | Houses Search, Views, and Action buttons. |
| `DataTableContent.tsx` | The main scrollable area of the table. |
| `DataTableModals.tsx` | Centralized container for Save View/Manage Column modals. |
| `DataTableActionButtons.tsx` | Renders "Create", "Export", and "Refresh" buttons. |

#### Specialized UI
| File | Responsibility |
| :--- | :--- |
| `SimpleDataTable/` | A lighter, zero-config version of the table. |
| `TableSearch/` | The debounced search input component. |
| `skeletons/` | Loading state placeholders. |

### Data & Utilities (`/columns` & `/utils`)

#### Column Construction (`/columns`)
| File | Responsibility |
| :--- | :--- |
| `generateFromSchema.tsx` | The "Factory" that converts backend types to UI cells. |
| `cellRenderers.tsx` | Predefined renders for Badges, Dates, Filesizes, etc. |
| `actionsColumn.tsx` | Standardized "Edit/Delete" actions column. |

#### Utility Logic (`/utils`)
| File | Responsibility |
| :--- | :--- |
| `columnSchema.ts` | Type definitions for the input data structure. |
| `tableLogicHelpers.ts` | Visibility and layout math. |
| `viewStateUtils.ts` | Comparing complex table states for view matching. |

### Types (`/types`)
*   `table.ts`: Public configuration types.
*   `state-slices.ts`: Definitions for Zustand store shapes.
*   `internal.ts`: Logic types shared across hooks.
*   `toolbar.ts`: Configuration for the top action bar.
