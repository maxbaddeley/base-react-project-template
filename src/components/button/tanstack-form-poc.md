# FRONT-42 — POC: onboarding form validation using TanStack Form, Zod + shadcn/ui

**Type:** Story | **Priority:** Medium | **Points:** 2 | **Epic:** Onboarding v2 | **Labels:** `tanstack-form` `zod` `shadcn` `poc` `forms` `onboarding`

---

## Background

We have no standardised approach to form state management or validation in the codebase. Before committing to a solution, this ticket covers a self-contained proof of concept using TanStack Form v1 + Zod + shadcn/ui field components inside the existing base-folder structure.

The goal is a single onboarding form — enough to validate real integration questions around error display, validation timing, field accessibility, and Zod schema wiring — without shipping production code.

---

## Scope — what to build

A single-page onboarding form with the following fields:

| Field          | Type        | Validation                                 |
| -------------- | ----------- | ------------------------------------------ |
| Full name      | Text input  | Required, min 2 chars                      |
| Email          | Text input  | Required, valid email format               |
| Password       | Text input  | Required, min 8 chars, at least one number |
| Team size      | Radio group | Required — Solo / Small / Medium / Large   |
| Accepted terms | Checkbox    | Must be `true` to submit                   |

On submit: `console.log` the full validated form value.

---

## Acceptance criteria

- [ ] Zod schema defined in a dedicated `onboarding-schema.ts` file
- [ ] Each field uses `form.Field` render prop pattern; validation mode (`onChange`)
- [ ] Errors rendered via shadcn `<FieldError />`; `data-invalid` on `<Field />` and `aria-invalid` on controls
- [ ] Submit button is disabled (or shows errors inline) when the form is invalid
- [ ] Form can be fully reset via `form.reset()`
- [ ] No browser-native validation (`noValidate` on the form element)
- [ ] Keyboard-navigable; errors announced to screen readers
- [ ] Short `POC_NOTES.md` covering what worked well, what was awkward, and any open questions

---

## Suggested file structure

```
src/
  features/
    onboarding/
      onboarding-form.tsx
      onboarding-schema.ts
      POC_NOTES.md
```

---

## Dependencies

```
@tanstack/react-form ^1.x
zod ^3.x
shadcn/ui (Field, Input, RadioGroup, Checkbox)
```

---

## Out of scope

- No API calls or real data persistence
- No routing integration
- No unit tests (follow-on ticket if POC is approved)

---

## Subtasks

- [ ] FRONT-43 — Install and configure dependencies
- [ ] FRONT-44 — Define Zod schema
- [ ] FRONT-45 — Build `OnboardingForm.tsx`
- [ ] FRONT-46 — Write `POC_NOTES.md`

---

## Links

- [TanStack Form overview](https://tanstack.com/form/latest/docs/overview)
- [shadcn/ui TanStack Form guide](https://ui.shadcn.com/docs/forms/tanstack-form)
