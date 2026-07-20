import type { ComponentProps } from 'react'
import { ResultMessage } from '@consus/react-ui'

export interface ChangePasswordSuccessPageProps
  extends Omit<ComponentProps<typeof ResultMessage>, 'title' | 'message' | 'buttonText' | 'onButtonClick'> {
  onLoginClick: () => void
  title?: string
  message: string
  buttonText?: string
}

export const ChangePasswordSuccessPage = ({
  message,
  title = '¡Exito!',
  buttonText = 'Ingresar',
  onLoginClick,
  className = '',
  ...props
}: ChangePasswordSuccessPageProps) => {
  return (
    <ResultMessage
      title={title}
      buttonText={buttonText}
      message={message}
      onButtonClick={onLoginClick}
      className={className}
      {...props}
    />
  )
}
