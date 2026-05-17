# Using Validation Outside the Form Module

`normalizeValidationRules` is not tied to the form. You can use it in any component — design-system primitives, custom inputs, or plain HTML elements.

---

## How it works

`normalizeValidationRules` converts rule descriptors into an array of executable functions.  
Each function receives a value and returns a string (error) or `null` (pass).  
You run them yourself at whatever point makes sense — on change, on blur, on submit.

---

## With a Design-System Primitive

```tsx
import { useState } from 'react';
import { normalizeValidationRules } from '@/utils/validation';
import { Input } from '@/design-system/modules/form/primitives';

function PhoneField() {
  const [value, setValue] = useState('');
  const [error, setError] = useState<string | undefined>();

  const rules = normalizeValidationRules([
    { kind: 'required', message: 'Phone is required' },
    { kind: 'pattern', value: '^\\+1', message: 'Must start with +1' },
  ]);

  const validate = (nextValue: string) => {
    for (const rule of rules) {
      if (typeof rule === 'function') {
        const result = rule(nextValue);
        if (result) { setError(result); return; }
      }
    }
    setError(undefined);
  };

  return (
    <Input
      value={value}
      onChange={(next) => { setValue(next); validate(next); }}
      isInvalid={Boolean(error)}
      errorMessage={error}
    />
  );
}
```

---

## With a Native HTML Input

```tsx
function PhoneField() {
  const [value, setValue] = useState('');
  const [error, setError] = useState<string | undefined>();

  const rules = normalizeValidationRules([
    { kind: 'required', message: 'Phone is required' },
    { kind: 'pattern', value: '^\\+1', message: 'Must start with +1' },
  ]);

  const validate = (nextValue: string) => {
    for (const rule of rules) {
      if (typeof rule === 'function') {
        const result = rule(nextValue);
        if (result) { setError(result); return; }
      }
    }
    setError(undefined);
  };

  return (
    <>
      <input
        value={value}
        onChange={(e) => { const next = e.target.value; setValue(next); validate(next); }}
      />
      {error && <p>{error}</p>}
    </>
  );
}
```

---

## Tips

- **Memoize rules.** Call `normalizeValidationRules` outside the component or inside `useMemo` so the array is not recreated on every render.
- **Validate on blur, not only on change.** For a better UX, validate on `onChange` only after the field has been touched at least once.
- **Zod schemas work too.** `normalizeValidationRules` also accepts a Zod schema (or anything with a `safeParse` method) in the same array alongside `kind`-based rules.
