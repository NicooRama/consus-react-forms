import type { ChangeEvent } from 'react'

/** Setter matching Formik's `setFieldValue` (and compatible RHF shims). */
type SetFieldValue = (field: string, value: unknown) => void

// --- Inlined string helpers (were @consus/js-utils `StrUtils`) ---
const lastChar = (value: string): string => value.charAt(value.length - 1)
const removeLastChar = (value: string): string => value.slice(0, -1)
const isCharNumber = (char: string): boolean => char.length === 1 && char >= '0' && char <= '9'
const count = (value: string, target: string): number => value.split(target).length - 1
const firstCapitalize = (value: string): string =>
  value.length === 0 ? value : value.charAt(0).toUpperCase() + value.slice(1)

/** Keep a single decimal comma separator, stripping invalid trailing characters. */
export const decimalInputOnChange = (event: ChangeEvent<HTMLInputElement>): void => {
  let value = event.target.value
  let last = lastChar(value)
  if (last === '.') {
    last = ','
    value = `${removeLastChar(value)},`
    event.target.value = value
  }
  if ((!isCharNumber(last) && last !== ',') || count(value, ',') > 1) {
    event.target.value = removeLastChar(value)
  }
}

/** Capitalize the first character of the input value. */
export const capitalizeInputOnChange = (event: ChangeEvent<HTMLInputElement>): void => {
  event.target.value = firstCapitalize(event.target.value)
}

export const handleNumericChange =
  (setFieldValue: SetFieldValue) =>
  (e: ChangeEvent<HTMLInputElement>): void => {
    decimalInputOnChange(e)
    setFieldValue(e.target.name, e.target.value)
  }

export const handleCapitalizeChange =
  (setFieldValue: SetFieldValue) =>
  (e: ChangeEvent<HTMLInputElement>): void => {
    capitalizeInputOnChange(e)
    setFieldValue(e.target.name, e.target.value)
  }
