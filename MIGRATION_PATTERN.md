# Migration pattern — rebuilding `@consus/react-forms` (legacy) → modern

Porting from LEGACY `F:\Proyectos\consus-react-forms\src` into MODERN `F:\Proyectos\consus-forms\src`.

**Goal:** drop-in replacement (same export + prop names) with correct, strict types so IDE
autocomplete works. This library is a thin adapter layer: each control wraps a `@consus/react-ui`
primitive and binds it to Formik (`Form*`) or react-hook-form (`HookForm*`). Port behavior faithfully.

---

## Hard rules

1. **No `[key: string]: any` / index signatures.** A control's props must extend `FormControlProps`
   AND the wrapped UI primitive's props, e.g.:
   ```ts
   import type { ComponentProps } from 'react'
   import { Input } from '@consus/react-ui'
   export interface FormInputProps
     extends FormControlProps,
       Omit<ComponentProps<typeof Input>, 'name' | 'value' | 'onChange'> {}
   ```
2. **No `React.FC`.** Use a plain typed function component (these controls return a wrapper, not a
   DOM node, so no `forwardRef` needed). Export the props interface.
3. **No `: any` in public prop types.** Type render-prop callbacks with the exported render types
   (below). Make list/array components generic (`<T,>`) where legacy used `any[]`.
4. **Read the theme typed** in styled blocks: `({ theme }) => theme.spacing.md` (the `DefaultTheme`
   augmentation ships from `@consus/react-ui`). Styling-only props → transient `$foo`.
5. **Keep the SAME export name, prop names, and default values** as legacy.

## Replacements (legacy → modern)

- `import { X } from '@consus/js-utils'` → **inline** the tiny helper. (e.g. `StrUtils.isEmpty`,
  `firstCapitalize`, etc.)
- `moment` → **`date-fns`** (already a dependency; matches `@consus/react-ui`). Only the date-time
  controls use it — port formatting/parsing to `date-fns` (`format`, `parse`).
- `react-router-dom` is **v7** (auth forms use `Link` / `useNavigate`; no `useHistory`/`Redirect`).
- Drop `prop-types`.

## Foundation you can import (already built — DO NOT modify these files)

```ts
import type { FormControlProps } from '../formControl.props'
import { FormControlWrapper, type FormControlRenderProps } from '../form-control-wrapper/FormControlWrapper'
import { HookFormControlWrapper, type HookFormRenderProps } from '../hook-form-control-wrapper/HookFormControlWrapper'
import { FormErrorMessage } from '../form-error-message/FormErrorMessage'
import { FormContainer } from '../form.layout'
import { SubmitButton } from '../submit-button/SubmitButton'
import { showFormErrors } from '../../utils/form.utils'
import { StandardValidations } from '../../validations/standard.validations'
```

The Formik control body receives `{ form, field }` typed as `FormControlRenderProps`; the RHF body
receives `{ form, field, fieldState, errorText, showError }` typed as `HookFormRenderProps`. The
`form` shim exposes `handleChange(name)`, `handleBlur(name)`, `setFieldValue`, `values`, etc. (same
shape under both adapters), so a control's inner JSX is nearly identical between the two families.

## `@consus/react-ui` primitives you compose (import by name)

`Input`, `Select`, `Checkbox`, `CheckOptionsSelector`, `RadioButtonGroup`, `Switch`, `Typeahead`,
`DatePicker`, `RangeDatePicker`, `RichInput`, `CheckOptionsSlider`, `RadioOptionsSlider`, `Card`,
`Text`, `Button`, `LoaderWrapper`, `Icon`, `Image`, `SmartImage`, and skeletons
(`SkeletonInput`, `SkeletonInputWithLabel`, `SkeletonRadioButtonGroup`, `SkeletonText`, …). Their
prop types are exported too (e.g. `InputProps`, `SelectProps`). Read the legacy control to see which
primitive + props it used.

## Stories & tests

- The Storybook preview wraps every story in `<ThemeProvider>` + global styles ONLY. Form controls
  need a form context, so each story must provide one:
  - **Formik controls:** wrap the story render in `<Formik initialValues={...} onSubmit={...}><Form>…</Form></Formik>` (from `formik`).
  - **RHF controls:** wrap in a component that calls `useForm()` and renders `<FormProvider {...methods}>…</FormProvider>` (from `react-hook-form`).
  - Auth forms that navigate: wrap in `<MemoryRouter>` (from `react-router-dom`).
- CSF3 format: `const meta = { title, component } satisfies Meta<typeof X>`. Provide required `args`
  on the meta (e.g. `name`) when the component requires them, or use a custom `render`.
- Tests optional this pass.

## Scope discipline

- ONLY create files inside the component directories you were assigned.
- Do NOT edit `src/index.ts`, `package.json`, `vite.config.ts`, `tsconfig*.json`, or anything under
  `src/validations/`, `src/utils/`, `src/hooks/`, or these foundation components:
  `formControl.props.ts`, `form-control-wrapper/`, `hook-form-control-wrapper/`,
  `form-error-message/`, `form.layout.ts`, `submit-button/`, `ConsusFormGlobalStyles.tsx`.
- Match legacy directory/file names. Read the legacy source and port faithfully.
