/**
 * @consus/react-forms — public entry point.
 *
 * Formik (`Form*`) and react-hook-form (`HookForm*`) adapters over `@consus/react-ui`,
 * plus validation helpers and authentication flows. Types are exported with
 * `export type` so `verbatimModuleSyntax` keeps them out of the runtime bundle while
 * remaining fully visible to IDEs and AI assistants.
 */

/* ------------------------------------------------------------------- Shared pieces */
export { FormControlWrapper } from './components/form-control-wrapper/FormControlWrapper'
export type {
  FormControlWrapperProps,
  FormControlRenderProps,
} from './components/form-control-wrapper/FormControlWrapper'
export { HookFormControlWrapper } from './components/hook-form-control-wrapper/HookFormControlWrapper'
export type {
  HookFormControlWrapperProps,
  HookFormRenderProps,
} from './components/hook-form-control-wrapper/HookFormControlWrapper'
export { FormErrorMessage } from './components/form-error-message/FormErrorMessage'
export type { FormErrorMessageProps } from './components/form-error-message/FormErrorMessage'
export { FormContainer } from './components/form.layout'
export type { FormContainerProps } from './components/form.layout'
export { SubmitButton } from './components/submit-button/SubmitButton'
export type { SubmitButtonProps } from './components/submit-button/SubmitButton'
export { ConsusFormGlobalStyles } from './components/ConsusFormGlobalStyles'
export type { FormControlProps } from './components/formControl.props'

/* ------------------------------------------------------------- Formik form controls */
export { FormInput } from './components/form-input/FormInput'
export { FormInputFile } from './components/form-input-file/FormInputFile'
export { FormInputImage } from './components/form-input-image/FormInputImage'
export { FormRichInput } from './components/form-rich-input/FormRichInput'
export { FormTextArea } from './components/form-text-area/FormTextArea'
export { FormCheckbox } from './components/form-checkbox/FormCheckbox'
export { FormCheckOptionSelector } from './components/form-check-option-selector/FormCheckOptionSelector'
export { FormRadioGroup } from './components/form-radio-group/FormRadioGroup'
export { FormSelect } from './components/form-select/FormSelect'
export { FormTypeahead } from './components/form-typeahead/FormTypeahead'
export { FormDateInput } from './components/form-date-input/FormDateInput'
export { FormDateTimeInput } from './components/form-date-time-input/FormDateTimeInput'
export { FormRangeDateInput } from './components/form-range-date-input/FormRangeDateInput'
export { FormCheckOptionsSlider } from './components/form-check-options-slider/FormCheckOptionsSlider'
export { FormRadioOptionsSlider } from './components/form-radio-options-slider/FormRadioOptionsSlider'
export { FormArray } from './components/form-array/FormArray'
export { FormArrayRow } from './components/form-array/FormArrayRow'
export { FormArrayCards } from './components/form-array/FormArrayCards/FormArrayCards'

/* ------------------------------------------------------- Formik skeletons */
export { FormInputSkeleton } from './components/form-input/FormInputSkeleton'
export { FormRadioGroupSkeleton } from './components/form-radio-group/FormRadioGroupSkeleton'
export { FormRadioGroupSkeleton as FormCheckGroupSkeleton } from './components/form-radio-group/FormRadioGroupSkeleton'
export { FormRichInputSkeleton } from './components/form-rich-input/FormRichInputSkeleton'

/* ------------------------------------------------ react-hook-form controls */
export { HookFormInput } from './components/hook-form-input/HookFormInput'
export { HookFormCheckbox } from './components/hook-form-checkbox/HookFormCheckbox'
export { HookFormSelect } from './components/hook-form-select/HookFormSelect'
export { HookFormTextArea } from './components/hook-form-text-area/HookFormTextArea'
export { HookFormRadioGroup } from './components/hook-form-radio-group/HookFormRadioGroup'
export { HookFormRichInput } from './components/hook-form-rich-input/HookFormRichInput'
export { HookFormTypeahead } from './components/hook-form-typeahead/HookFormTypeahead'
export { HookFormDateInput } from './components/hook-form-date-input/HookFormDateInput'
export { HookFormDateTimeInput } from './components/hook-form-date-time-input/HookFormDateTimeInput'
export { HookFormRangeDateInput } from './components/hook-form-range-date-input/HookFormRangeDateInput'
export { HookFormInputFile } from './components/hook-form-input-file/HookFormInputFile'
export { HookFormInputImage } from './components/hook-form-input-image/HookFormInputImage'
export { HookFormCheckOptionSelector } from './components/hook-form-check-option-selector/HookFormCheckOptionSelector'
export { HookFormCheckOptionsSlider } from './components/hook-form-check-options-slider/HookFormCheckOptionsSlider'
export { HookFormRadioOptionsSlider } from './components/hook-form-radio-options-slider/HookFormRadioOptionsSlider'
export { HookFormArray } from './components/hook-form-array/HookFormArray'
export { HookFormArrayRow } from './components/hook-form-array/HookFormArrayRow'
export { HookFormArrayCards } from './components/hook-form-array/HookFormArrayCards/HookFormArrayCards'

/* ------------------------------------------------------------------ Authentication */
export { SignInForm } from './components/authentication/sign-in/SignInForm'
export { SignUpForm } from './components/authentication/sign-up/SignUpForm'
export { EmailForm } from './components/authentication/email-form/EmailForm'
export { PasswordForm } from './components/authentication/password-form/PasswordForm'
export { ActivateAccountEmailPage } from './components/authentication/activation/ActivateAccountEmailPage'
export { ActivationEmailSentPage } from './components/authentication/activation/ActivationEmailSentPage'
export { ChangePasswordSuccessPage } from './components/authentication/change-password/ChangePasswordSuccessPage'
export { RecoverPasswordEmailPage } from './components/authentication/change-password/RecoverPasswordEmailPage'
export { RecoverPasswordEmailSentPage } from './components/authentication/change-password/RecoverPasswordEmailSentPage'
export { signUpIcon, signInIcon } from './components/authentication/auth.icons'
export { passwordValidation } from './components/authentication/authentication.validations'

/* -------------------------------------------------------------------- Validations */
export { StandardValidations } from './validations/standard.validations'
export { alphanumericSpace } from './validations/regularExpressions'
export { youtubeNormalizeUrl, youtubeRegexValidation } from './validations/youtube.validations'

/* ------------------------------------------------------------ Utilities & hooks */
export {
  decimalInputOnChange,
  capitalizeInputOnChange,
  handleCapitalizeChange,
  handleNumericChange,
} from './utils/field.handlers'
export { showFormErrors } from './utils/form.utils'
export { usePreventAutocomplete } from './hooks/usePreventAutocomplete'
