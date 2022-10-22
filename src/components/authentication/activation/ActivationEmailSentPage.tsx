import {Container, ResultMessage} from '@consus/react-ui-v2';
import PropTypes from 'prop-types';

export interface ActivationEmailSentPageProps {
    title?: string;
    message: string;
    className?: string;
}

/** @jsxImportSource @emotion/react */
export const ActivationEmailSentPage = ({message, title="¡Activacion enviada!", className = ""}: ActivationEmailSentPageProps) => {
    return (
        <Container className={className}>
            <ResultMessage message={message} title={title}/>
        </Container>
    )
};

ActivationEmailSentPage.propTypes = {
    className: PropTypes.string,
};
