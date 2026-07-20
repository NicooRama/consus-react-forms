# @consus/react-forms

Modern rebuild of the Consus React forms library. Same public API as the legacy `@consus/react-forms`
(drop-in replacement), rebuilt on the current stack with **first-class IDE autocomplete**.

Thin adapter layer over [`@consus/react-ui`](../consus-ui): each control binds a UI primitive to
**Formik** (`Form*`) or **react-hook-form** (`HookForm*`). Built with **React 19 (18+ compatible)**,
**styled-components v6**, **Vite (multi-entry library)**, **Vitest**, and **Storybook 10**.

---

## Why this rebuild

Same autocomplete-killers as the UI library, now fixed:

| Legacy problem | Fix here |
| --- | --- |
| `[props: string]: any` on `FormControlProps` and every control | Each control extends `FormControlProps` **and** the wrapped primitive's props via `Omit<ComponentProps<typeof X>, …>` |
| `React.FC` + `any` render callbacks | Plain typed components; render bodies typed with `FormControlRenderProps` / `HookFormRenderProps` |
| `moment` (deprecated) in date-time controls | Replaced with `date-fns` (matches `@consus/react-ui`) |
| `@consus/js-utils` runtime dep | Inlined the few helpers used |
| `moduleResolution: node` + styled-components v5 | `moduleResolution: Bundler`, styled-components v6 |

The theme is fully typed inside styled blocks because the `DefaultTheme` augmentation ships from
`@consus/react-ui` (a peer) and is pulled into the type graph.

---

## Install

```bash
npm install @consus/react-forms
npm install @consus/react-ui react react-dom styled-components formik react-hook-form yup
```

`formik`, `react-hook-form`, `yup` and `react-router-dom` are **optional peers** — install only the
ones the controls you use need (Formik `Form*`, RHF `HookForm*`, `yup` for `StandardValidations`,
router for the auth pages).

## Usage

```tsx
import { Formik, Form } from 'formik'
import * as Yup from 'yup'
import { FormInput, FormCheckbox, SubmitButton, StandardValidations } from '@consus/react-forms'

const schema = Yup.object({ email: StandardValidations.mail(), password: StandardValidations.password() })

export const LoginForm = () => (
  <Formik initialValues={{ email: '', password: '', remember: false }} validationSchema={schema} onSubmit={() => {}}>
    <Form>
      <FormInput name="email" label="Email" />
      <FormInput name="password" label="Contraseña" type="password" />
      <FormCheckbox name="remember" label="Recordarme" />
      <SubmitButton>Ingresar</SubmitButton>
    </Form>
  </Formik>
)
```

Mount `ConsusFormGlobalStyles` once (alongside `@consus/react-ui`'s `ConsusGlobalStyles`).

---

## Scripts

```bash
npm run storybook     # component catalog at :6006
npm test              # Vitest
npm run typecheck     # tsc --noEmit
npm run build         # type-check + Vite multi-entry build (dist/)
```

---

## Status

Full library migrated: **both control families** (Formik `Form*` + react-hook-form `HookForm*`),
the dynamic array components, auth flows, validation helpers, field handlers and hooks — ~90
component/story files, 6 tests, `tsc --noEmit` clean, tree-shakeable ESM + CJS + per-file `.d.ts`.

### Local development note

For local dev this project consumes `@consus/react-ui` from a packed tarball
(`file:./consus-react-ui-4.0.1.tgz`) rather than a symlink — a symlinked `file:../consus-ui` pulls
in that package's dev-only `@types/react`, which produces `TS2742` "cannot be named without a
reference" errors in generated declarations. When publishing, point the dependency at the real
npm `@consus/react-ui`. Storybook/tests also need `@consus/react-ui`'s optional peers
(`react-toastify`, `react-tooltip`, `react-router-dom`) installed so its barrel can be evaluated.
