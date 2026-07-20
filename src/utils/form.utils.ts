import { getIn } from 'formik'

/**
 * Whether a field's validation error should be shown: it has been touched (or the
 * form was submitted at least once) AND an error exists for that field.
 * Faithful port of the legacy predicate.
 */
export const showFormErrors = (
  touched: object,
  errors: object,
  submitCount: number,
  name: string,
): boolean => !!((getIn(touched, name) || submitCount > 0) && getIn(errors, name))
