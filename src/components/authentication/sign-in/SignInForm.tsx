import type { ComponentProps, ComponentType } from 'react'
import { Button, type ButtonProps, FormFrame, Text } from '@consus/react-ui'
import { Form, Formik, type FormikHelpers } from 'formik'
import * as Yup from 'yup'
import { Link, type LinkProps } from 'react-router-dom'
import styled from 'styled-components'

import { StandardValidations } from '../../../validations/standard.validations'
import { signInIcon } from '../auth.icons'
import { FormInput } from '../../form-input/FormInput'
import { SubmitButton } from '../../submit-button/SubmitButton'

const StyledForm = styled(Form)`
  display: grid;
  grid-template-columns: 1fr;
  grid-gap: ${({ theme }) => theme.spacing.sm}px;

  .form-title {
    text-align: center;
  }

  .recover-links {
    display: flex;

    a {
      padding: 0;
      border: 0;
      text-decoration: none;

      &:hover {
        text-decoration: underline;
      }

      &:first-of-type {
        margin-right: auto;
      }

      &:last-of-type {
        text-align: right;
      }
    }
  }

  .submit-container {
    display: flex;
    text-align: right;

    &:last-child {
      margin-left: auto;
    }
  }
`

/** `Button` rendered as a react-router `Link` (accepts the extra `to` prop). */
const RouterButton = Button as ComponentType<ButtonProps & Omit<LinkProps, 'children'>>

interface SignInFormValues {
  username: string
  password: string
}

export interface SignInFormMessages {
  title: string
  username: {
    label: string
    error: {
      empty: string
    }
  }
  password: {
    label: string
    error: {
      empty: string
    }
  }
  recoverPassword: string
  activateAccount: string
  button: string
}

export interface SignInFormProps
  extends Omit<ComponentProps<typeof FormFrame>, 'icon' | 'children' | 'onSubmit'> {
  onSubmit: (values: object) => Promise<void>
  messages?: SignInFormMessages
  recoverPasswordLink?: string
  activateAccountLink?: string
}

export const signInFormDefaultMessages: SignInFormMessages = {
  title: 'Ingresar',
  username: {
    label: 'Correo electrónico',
    error: {
      empty: 'Ingrese una dirección de correo electrónico',
    },
  },
  password: {
    label: 'Contraseña',
    error: {
      empty: 'Ingrese una contraseña',
    },
  },
  recoverPassword: 'Olvide mi contraseña',
  activateAccount: 'Reenviar mail de activación',
  button: 'Ingresar',
}

export const SignInForm = ({
  onSubmit,
  messages = signInFormDefaultMessages,
  recoverPasswordLink = '/cuenta/recuperar-contrasena',
  activateAccountLink = '/cuenta/reenviar-activacion',
  ...props
}: SignInFormProps) => {
  const handleSubmit = async (
    values: SignInFormValues,
    { setSubmitting }: FormikHelpers<SignInFormValues>,
  ) => {
    try {
      await onSubmit(values)
    } catch (e) {
      setSubmitting(false)
      throw e
    }
  }

  const validationSchema = Yup.object().shape({
    username: StandardValidations.mail(messages.username.error.empty),
    password: Yup.string().required(messages.password.error.empty),
  })

  return (
    <Formik<SignInFormValues>
      initialValues={{ username: '', password: '' }}
      validationSchema={validationSchema}
      enableReinitialize
      onSubmit={handleSubmit}
    >
      <FormFrame icon={signInIcon} {...props}>
        <StyledForm>
          <Text size="lg" weight="semiBold" className="form-title">
            {messages.title}
          </Text>
          <FormInput type="email" maxLength={100} name="username" label={messages.username.label} />
          <FormInput type="password" maxLength={16} name="password" label={messages.password.label} />
          <div className="recover-links">
            <RouterButton tag={Link} to={recoverPasswordLink} variant="tertiary">
              {messages.recoverPassword}
            </RouterButton>
            <RouterButton tag={Link} to={activateAccountLink} variant="tertiary">
              {messages.activateAccount}
            </RouterButton>
          </div>
          <div className="submit-container">
            <SubmitButton>{messages.button}</SubmitButton>
          </div>
        </StyledForm>
      </FormFrame>
    </Formik>
  )
}
