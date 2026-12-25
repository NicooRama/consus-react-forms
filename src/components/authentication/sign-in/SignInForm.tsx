import type { ComponentProps, ComponentType } from 'react'
import { Button, type ButtonProps, FormFrame, Text } from '@consus/react-ui'
import { Form, Formik, type FormikHelpers } from 'formik'
import * as Yup from 'yup'
import { Link, type LinkProps } from 'react-router-dom'

import { StandardValidations } from '../../../validations/standard.validations'
import { signInIcon } from '../auth.icons'
import { FormInput } from '../../form-input/FormInput'
import { SubmitButton } from '../../submit-button/SubmitButton'

/** Una columna con la separación estándar entre campos, compartida por los formularios de auth. */
const AUTH_FORM = 'grid grid-cols-1 gap-2'

/*
 * Los dos links de recuperación se empujan a los extremos de la fila.
 * `mr-auto` sobre el primero y no `justify-between` sobre el contenedor: así el
 * layout no cambia si alguno de los dos no se renderiza.
 */
const RECOVER_LINKS = 'flex'
const RECOVER_LINK = 'border-0 p-0 no-underline hover:underline'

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
        <Form className={AUTH_FORM}>
          <Text size="lg" weight="semiBold" className="form-title text-center">
            {messages.title}
          </Text>
          <FormInput type="email" maxLength={100} name="username" label={messages.username.label} />
          <FormInput type="password" maxLength={16} name="password" label={messages.password.label} />
          <div className={RECOVER_LINKS}>
            <RouterButton
              asChild={Link}
              to={recoverPasswordLink}
              variant="tertiary"
              className={`${RECOVER_LINK} mr-auto`}
            >
              {messages.recoverPassword}
            </RouterButton>
            <RouterButton
              asChild={Link}
              to={activateAccountLink}
              variant="tertiary"
              className={`${RECOVER_LINK} text-right`}
            >
              {messages.activateAccount}
            </RouterButton>
          </div>
          <div className="submit-container ml-auto flex text-right">
            <SubmitButton>{messages.button}</SubmitButton>
          </div>
        </Form>
      </FormFrame>
    </Formik>
  )
}
