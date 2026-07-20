import type { ComponentProps } from 'react'
import { Container } from '@consus/react-ui'

import { EmailForm, emailFormDefaultMessages, type EmailFormMessages } from '../email-form/EmailForm'

export interface ActivationPageProps extends Omit<ComponentProps<typeof Container>, 'children' | 'onSubmit'> {
  onSubmit: ({ username }: { username: string }) => Promise<void>
  messages?: EmailFormMessages
}

export const activationAccountEmailPageMessages: EmailFormMessages = {
  ...emailFormDefaultMessages,
  title: '¡Activemos tu cuenta!',
  button: 'Enviar',
}

export const ActivateAccountEmailPage = ({
  messages = activationAccountEmailPageMessages,
  onSubmit,
  className,
  ...props
}: ActivationPageProps) => {
  return (
    <Container className={className} {...props}>
      <EmailForm messages={messages} onSubmit={onSubmit} />
    </Container>
  )
}
