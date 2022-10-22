import {Container, ResultMessage} from '@consus/react-ui-v2';
import PropTypes from 'prop-types';

export interface RecoverPasswordEmailSentPageProps {
    title?: string;
    message: string;
    className?: string;
}

export const RecoverPasswordEmailSentPage = ({
                                                 message,
                                                 title = "¡Recuperación en camino!",
                                                 className = ""
                                             }: RecoverPasswordEmailSentPageProps) => {
    return (
        <Container className={className}>
            <ResultMessage message={message}
                           title={title}/>
        </Container>
    )
};

RecoverPasswordEmailSentPage.propTypes = {
    className: PropTypes.string,
};
