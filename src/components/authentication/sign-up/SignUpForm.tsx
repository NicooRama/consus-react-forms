import type { ComponentProps } from 'react'
import { FormFrame, Text } from '@consus/react-ui'
import { Form, Formik, type FormikHelpers } from 'formik'
import * as Yup from 'yup'
import { Link } from 'react-router-dom'

import { passwordValidation } from '../authentication.validations'
import { StandardValidations } from '../../../validations/standard.validations'
import { FormInput } from '../../form-input/FormInput'
import { SubmitButton } from '../../submit-button/SubmitButton'
import { signUpIcon } from '../auth.icons'

/** Una columna con la separación estándar entre campos, compartida por los formularios de auth. */
const AUTH_FORM = 'grid grid-cols-1 gap-2'

/*
 * El link hereda el color del texto y solo se distingue al hover. Los selectores
 * descendientes son necesarios porque el `<a>` viene del `children` que arma el
 * consumidor con `messages.terms`, no de un elemento propio.
 */
const TERMS = [
  'text-xs',
  '[&_a]:text-(--consus-fg-default)',
  '[&_a]:hover:text-(--consus-fg-brand)',
].join(' ')

interface SignUpFormValues {
  username: string
  password: string
}

export interface SignUpFormMessages {
  title: string
  mail: {
    error: {
      empty: string
    }
    label: string
  }
  password: {
    error: {
      empty: string
      min: string
      max: string
    }
    label: string
  }
  terms: {
    description: string
    button: string
  }
  button: string
}

export interface SignUpFormProps
  extends Omit<ComponentProps<typeof FormFrame>, 'icon' | 'children' | 'onSubmit'> {
  onSubmit: (values: object) => Promise<void>
  termsAndConditionsLink?: string
  messages?: SignUpFormMessages
}

export const defaultSingUpMessages: SignUpFormMessages = {
  title: '¡Crea tu cuenta!',
  mail: {
    error: {
      empty: 'Ingrese una dirección de correo electrónico',
    },
    label: 'Correo electrónico',
  },
  password: {
    error: {
      empty: 'Ingrese una contraseña',
      min: 'La contraseña debe tener al menos 6 caracteres',
      max: 'La contraseña debe tener como maximo 16 caracteres',
    },
    label: 'Contraseña',
  },
  terms: {
    description: 'Al registrarte estas de acuerdo con nuestros ',
    button: 'terminos y condiciones',
  },
  button: 'Registrarse',
}

export const SignUpForm = ({
  onSubmit,
  messages = defaultSingUpMessages,
  termsAndConditionsLink = '/terminos-y-condiciones',
  ...props
}: SignUpFormProps) => {
  const handleSubmit = async (
    values: SignUpFormValues,
    { setSubmitting }: FormikHelpers<SignUpFormValues>,
  ) => {
    try {
      await onSubmit(values)
    } catch (e) {
      setSubmitting(false)
      throw e
    }
  }

  const validationSchema = Yup.object().shape({
    username: StandardValidations.mail(messages.mail.error.empty),
    password: passwordValidation(
      messages.password.error.min,
      messages.password.error.max,
      messages.password.error.empty,
    ),
  })

  return (
    <Formik<SignUpFormValues>
      initialValues={{ username: '', password: '' }}
      validationSchema={validationSchema}
      enableReinitialize
      onSubmit={handleSubmit}
    >
      <FormFrame icon={signUpIcon} {...props}>
        <Form className={AUTH_FORM}>
          <Text size="lg" weight="semiBold" className="form-title text-center">
            {messages.title}
          </Text>
          <FormInput type="email" maxLength={100} name="username" label={messages.mail.label} />
          <FormInput type="password" maxLength={16} name="password" label={messages.password.label} />
          <div className={TERMS}>
            {messages.terms.description} <Link to={termsAndConditionsLink}>{messages.terms.button}</Link>
          </div>
          <SubmitButton>{messages.button}</SubmitButton>
        </Form>
      </FormFrame>
    </Formik>
  )
}
