import type { ComponentProps } from 'react'
import { Container, ResultMessage } from '@consus/react-ui'

export interface ActivationEmailSentPageProps extends Omit<ComponentProps<typeof Container>, 'children'> {
  title?: string
  message: string
}

export const ActivationEmailSentPage = ({
  message,
  title = '¡Activacion enviada!',
  className = '',
  ...props
}: ActivationEmailSentPageProps) => {
  return (
    <Container className={className} {...props}>
      <ResultMessage message={message} title={title} />
    </Container>
  )
}
