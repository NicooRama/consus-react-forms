import type { ComponentProps } from 'react'
import { Container, ResultMessage } from '@consus/react-ui'

export interface RecoverPasswordEmailSentPageProps extends Omit<ComponentProps<typeof Container>, 'children'> {
  title?: string
  message: string
}

export const RecoverPasswordEmailSentPage = ({
  message,
  title = '¡Recuperación en camino!',
  className = '',
  ...props
}: RecoverPasswordEmailSentPageProps) => {
  return (
    <Container className={className} {...props}>
      <ResultMessage message={message} title={title} />
    </Container>
  )
}
