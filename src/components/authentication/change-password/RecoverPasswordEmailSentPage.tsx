import React from "react"
import {Container, ResultMessage} from '@consus/react-ui';

export interface RecoverPasswordEmailSentPageProps {
  title?: string;
  message: string;
  className?: string;
}

export const RecoverPasswordEmailSentPage: React.FC<RecoverPasswordEmailSentPageProps> = ({
                                               message,
                                               title = "¡Recuperación en camino!",
                                               className = ""
                                             }) => {
  return (
    <Container className={className}>
      <ResultMessage message={message}
                     title={title}/>
    </Container>
  )
};
