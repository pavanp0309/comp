# How to Add a New Form Primitive Element

## Steps

1. **Add the field type** — `model/types/field.ts`
   Add your new type string to the `FormFieldType` union.
   If the field needs custom schema options (e.g. `minDate`), extend `FormFieldSchema` in `model/types/schema.ts`.

2. **Create the primitive component** — `ui/primitives/{YourComponent}/`
   Four files: `Component.tsx`, `index.ts`, `Component.test.tsx`, `Component.stories.tsx`.
   The component wraps a React Aria base, accepts an `errorMessage` prop, and renders `<FieldError>` beneath the input.

3. **Register the primitive** — `ui/primitives/index.ts`
   Add a re-export line for your new component.

4. **Write a renderer** — `ui/fieldRenderers/{name}Renderer.tsx`
   Receives `FieldRendererProps` (defined in `ui/fieldRenderers/types.ts`) and maps them to your primitive's props. No logic — just prop bridging.

5. **Register the renderer** — `ui/fieldRenderers/rendererRegistry.ts`
   Add your renderer to the map keyed by the `FormFieldType` string from Step 1.
   `FormField.tsx` calls `getRenderer(field.type)` — it picks it up automatically from here.

6. **Public export (if needed)** — `index.ts` (module root)
   Export the primitive if consumers need to use it standalone outside of `<Form />`.

---

## Rules

- Always use React Aria Component to build the primitive, this is main rule
- Primitives do not have hooks or store access.
- Renderers are thin — only map `FieldRendererProps` to primitive props.
- Always render `<FieldError>` even when there is no error.
