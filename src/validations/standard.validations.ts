import * as Yup from 'yup'
import type { NumberSchema, StringSchema, ObjectSchema, DateSchema, AnySchema } from 'yup'
import validator from 'validator'

import { alphanumericSpace } from './regularExpressions'

/** Inlined from `@consus/js-utils` `StrUtils.isEmpty`. */
const isEmpty = (value: unknown): boolean =>
  value === null || value === undefined || (typeof value === 'string' && value.trim() === '')

const mail = (
  msg = 'Debe ingresar un mail',
  formatErrorMsg = 'El mail ingresado es incorrecto',
): StringSchema =>
  Yup.string()
    .test('mail', formatErrorMsg, (value) => {
      if (isEmpty(value)) return true
      return validator.isEmail(String(value))
    })
    .required(msg)

function equalTo(ref: Yup.Reference, msg?: string) {
  return Yup.mixed().test({
    name: 'equalTo',
    exclusive: false,
    // eslint-disable-next-line no-template-curly-in-string
    message: msg || '${path} must be the same as ${reference}',
    params: { reference: ref.path },
    test(value) {
      return value === this.resolve(ref)
    },
  })
}

// Register the custom `equalTo` method on Yup string schemas. `addMethod`'s types
// expect the fn to return the same schema type; our test returns a mixed schema at
// runtime, so we loosen just the `addMethod` signature (not the method itself).
;(Yup.addMethod as (schema: unknown, name: string, fn: unknown) => void)(
  Yup.string,
  'equalTo',
  equalTo,
)

/**
 * Opinionated Yup builders for common fields. Messages default to Spanish — pass
 * your own to override. Kept API-compatible with the legacy library.
 */
export const StandardValidations = {
  nameSpace: (required = true, mensaje = 'Debe ingresar un nombre'): StringSchema => {
    let validation = Yup.string().matches(
      alphanumericSpace,
      'El nombre solo puede contener letras, numeros y espacios',
    )
    if (required) validation = validation.required(mensaje)
    return validation
  },
  number: (max = 1000, required = true, requiredMsg = 'Ingrese un número'): NumberSchema => {
    let schema = Yup.number()
    if (required) schema = schema.typeError(requiredMsg)
    schema = schema.max(max, `Debe ser menor a ${max}`).positive('Ingrese un número mayor a 0')
    return required ? schema.required('Ingrese un número') : schema
  },
  objectRequired: (msg = 'Seleccione una opcion'): ObjectSchema<object> =>
    Yup.object().nullable().required(msg) as ObjectSchema<object>,
  date: (msg = 'Ingrese una fecha y hora'): DateSchema => Yup.date().typeError(msg).required(msg),
  string: (msg: string): StringSchema => Yup.string().required(msg),
  mail,
  password: (msg = 'Debe ingresar una contraseña'): StringSchema =>
    Yup.string().nullable().min(8, 'La contraseña debe tener al menos 8 caracteres').required(msg),
  confirmPassword: (ref = 'password'): AnySchema =>
    (Yup.string() as unknown as { equalTo: (r: Yup.Reference, m: string) => AnySchema })
      .equalTo(Yup.ref(ref), 'Las contraseñas ingresadas no coinciden')
      .required('Debe reingresar la contraseña'),
}
