import { describe, expect, it } from 'vitest'
import * as Yup from 'yup'

import { StandardValidations } from './standard.validations'

describe('StandardValidations', () => {
  it('mail accepts valid emails and rejects invalid ones', async () => {
    const schema = StandardValidations.mail()
    await expect(schema.validate('user@example.com')).resolves.toBe('user@example.com')
    await expect(schema.validate('not-an-email')).rejects.toBeInstanceOf(Yup.ValidationError)
  })

  it('password requires at least 8 characters', async () => {
    const schema = StandardValidations.password()
    await expect(schema.validate('longenough')).resolves.toBe('longenough')
    await expect(schema.validate('short')).rejects.toBeInstanceOf(Yup.ValidationError)
  })

  it('number rejects values over the max', async () => {
    const schema = StandardValidations.number(10)
    await expect(schema.validate(5)).resolves.toBe(5)
    await expect(schema.validate(20)).rejects.toBeInstanceOf(Yup.ValidationError)
  })

  it('confirmPassword matches a referenced field', async () => {
    const schema = Yup.object({
      password: StandardValidations.password(),
      confirm: StandardValidations.confirmPassword('password'),
    })
    await expect(schema.validate({ password: 'abcd1234', confirm: 'abcd1234' })).resolves.toBeTruthy()
    await expect(
      schema.validate({ password: 'abcd1234', confirm: 'different' }),
    ).rejects.toBeInstanceOf(Yup.ValidationError)
  })
})
