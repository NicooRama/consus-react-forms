import React from "react"
import {Container, ResultMessage} from '@consus/react-ui';
import PropTypes from 'prop-types';

export interface ActivationEmailSentPageProps {
  title?: string;
  message: string;
  className?: string;
}

export const ActivationEmailSentPage: React.FC<ActivationEmailSentPageProps> = ({message, title="¡Activacion enviada!", className = ""}) => {
  return (
    <Container className={className}>
      <ResultMessage message={message} title={title}/>
    </Container>
  )
};

ActivationEmailSentPage.propTypes = {
  className: PropTypes.string,
};
