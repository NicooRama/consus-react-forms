import type { ComponentProps } from 'react'
import { FormFrame, Text, fontAwesomeToIcon } from '@consus/react-ui'
import { Form, Formik, type FormikHelpers } from 'formik'
import * as Yup from 'yup'
import { faLock } from '@fortawesome/free-solid-svg-icons'
import styled from 'styled-components'

import { FormInput } from '../../form-input/FormInput'
import { SubmitButton } from '../../submit-button/SubmitButton'
import { passwordValidation } from '../authentication.validations'

const StyledForm = styled(Form)`
  display: grid;
  grid-template-columns: 1fr;
  grid-gap: ${({ theme }) => theme.spacing.sm}px;
  .form-title {
    text-align: center;
  }
`

export interface PasswordFormMessages {
  title: string
  password: {
    error: {
      empty: string
      min: string
      max: string
    }
    label: string
  }
  button: string
}

export interface PasswordFormProps
  extends Omit<ComponentProps<typeof FormFrame>, 'icon' | 'children' | 'onSubmit'> {
  name?: string
  onSubmit: (values: Record<string, string>) => Promise<void>
  messages?: PasswordFormMessages
}

export const passwordFormDefaultMessages: PasswordFormMessages = {
  title: 'Ingresa tu contraseña',
  password: {
    error: {
      empty: 'Ingrese una contraseña',
      min: 'La contraseña debe tener al menos 6 caracteres',
      max: 'La contraseña debe tener como maximo 16 caracteres',
    },
    label: 'Contraseña',
  },
  button: 'Guardar',
}

export const PasswordForm = ({
  name = 'password',
  onSubmit,
  messages = passwordFormDefaultMessages,
  ...props
}: PasswordFormProps) => {
  const handleSubmit = async (
    values: Record<string, string>,
    { setSubmitting }: FormikHelpers<Record<string, string>>,
  ) => {
    try {
      await onSubmit(values)
    } catch (e) {
      setSubmitting(false)
      throw e
    }
  }

  return (
    <Formik<Record<string, string>>
      initialValues={{ [name]: '' }}
      validationSchema={Yup.object().shape({
        [name]: passwordValidation(
          messages.password.error.min,
          messages.password.error.max,
          messages.password.error.empty,
        ),
      })}
      enableReinitialize
      onSubmit={handleSubmit}
    >
      <FormFrame icon={fontAwesomeToIcon(faLock)} {...props}>
        <StyledForm>
          <Text size="lg" weight="semiBold" className="form-title">
            {messages.title}
          </Text>
          <FormInput type="password" maxLength={16} name={name} label={messages.password.label} />
          <SubmitButton>{messages.button}</SubmitButton>
        </StyledForm>
      </FormFrame>
    </Formik>
  )
}
