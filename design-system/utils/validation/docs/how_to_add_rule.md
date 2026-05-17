# How to Add a New Validation Rule

Rules are defined across three files. Touch them in this order.

---

## 1. `types.ts` — Declare the rule shape

Add a new variant to `SerializableValidationRule`. Include any parameters the rule needs plus an optional `message`.

```ts
| { kind: 'vin'; message?: string }
```

---

## 2. `runtimeValidators.ts` — Write the validator function

Add a function to the `runtimeValidators` object.  
Return `null` on pass, a string (the error message) on fail.

```ts
vin: (message = 'Invalid VIN'): RuntimeValidatorFunction =>
  (value) => {
    if (!value) return null;
    return /^[A-HJ-NPR-Z0-9]{17}$/.test(String(value)) ? null : message;
  },
```

> If your rule uses a regex, hoist it to a module-level `const` (like the existing `EMAIL_REGEX`) so it is not recompiled on every call.

---

## 3. `normalizeValidationRules.ts` — Wire it in

Two spots in this file:

**`isSerializableValidationRule` — type guard switch**  
Lets the normalizer recognise your new `kind`:

```ts
case 'vin':
  return true;
```

**`fromSerializableRule` — execution switch**  
Calls your runtime validator when the rule is encountered:

```ts
case 'vin':
  return [runtimeValidators.vin(descriptor.message)];
```

---

After these three changes, `normalizeValidationRules` picks up the rule automatically.  
It works both inside the form module and in any standalone usage.
