import type { ComponentProps } from 'react'
import { FormFrame, type IconInterface, Text, fontAwesomeToIcon } from '@consus/react-ui'
import { Form, Formik, type FormikHelpers } from 'formik'
import * as Yup from 'yup'
import { faEnvelope } from '@fortawesome/free-regular-svg-icons'
import styled from 'styled-components'

import { StandardValidations } from '../../../validations/standard.validations'
import { FormInput } from '../../form-input/FormInput'
import { SubmitButton } from '../../submit-button/SubmitButton'

const StyledForm = styled(Form)`
  display: grid;
  grid-template-columns: 1fr;
  grid-gap: ${({ theme }) => theme.spacing.sm}px;

  .form-title {
    text-align: center;
  }
`

interface EmailFormValues {
  username: string
}

export interface EmailFormMessages {
  title: string
  mail: {
    error: {
      empty: string
    }
    label: string
  }
  button: string
}

export interface EmailFormProps
  extends Omit<ComponentProps<typeof FormFrame>, 'icon' | 'children' | 'onSubmit'> {
  onSubmit: (values: EmailFormValues) => Promise<void>
  icon?: IconInterface
  messages?: EmailFormMessages
}

export const emailFormDefaultMessages: EmailFormMessages = {
  title: '',
  mail: {
    error: {
      empty: 'Ingrese una dirección de correo electrónico',
    },
    label: 'Correo electrónico',
  },
  button: '',
}

export const EmailForm = ({
  icon = fontAwesomeToIcon(faEnvelope),
  onSubmit,
  messages = emailFormDefaultMessages,
  ...props
}: EmailFormProps) => {
  const handleSubmit = async (
    values: EmailFormValues,
    { setSubmitting }: FormikHelpers<EmailFormValues>,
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
  })

  return (
    <Formik<EmailFormValues>
      initialValues={{ username: '' }}
      validationSchema={validationSchema}
      enableReinitialize
      onSubmit={handleSubmit}
    >
      <FormFrame icon={icon} {...props}>
        <StyledForm>
          <Text size="lg" weight="semiBold" className="form-title">
            {messages.title}
          </Text>
          <FormInput type="email" maxLength={100} name="username" label={messages.mail.label} />
          <SubmitButton>{messages.button}</SubmitButton>
        </StyledForm>
      </FormFrame>
    </Formik>
  )
}
