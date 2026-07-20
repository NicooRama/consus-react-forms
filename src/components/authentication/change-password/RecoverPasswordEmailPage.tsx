import type { ComponentProps } from 'react'
import { Container, fontAwesomeToIcon } from '@consus/react-ui'
import { faEnvelope } from '@fortawesome/free-regular-svg-icons'

import { EmailForm, emailFormDefaultMessages, type EmailFormMessages } from '../email-form/EmailForm'

export interface RecoverPasswordEmailPageProps
  extends Omit<ComponentProps<typeof Container>, 'children' | 'onSubmit'> {
  onSubmit: ({ username }: { username: string }) => Promise<void>
  messages?: EmailFormMessages
}

export const recoverPasswordEmailPageDefaultMessages: EmailFormMessages = {
  ...emailFormDefaultMessages,
  title: '¡Recuperemos tu contraseña!',
  button: 'Enviar',
}

export const RecoverPasswordEmailPage = ({
  messages = recoverPasswordEmailPageDefaultMessages,
  onSubmit,
  className = '',
  ...props
}: RecoverPasswordEmailPageProps) => {
  return (
    <Container className={className} {...props}>
      <EmailForm messages={messages} onSubmit={onSubmit} icon={fontAwesomeToIcon(faEnvelope)} />
    </Container>
  )
}
