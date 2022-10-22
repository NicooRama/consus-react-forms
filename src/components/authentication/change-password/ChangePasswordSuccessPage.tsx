import PropTypes from 'prop-types';
import {ResultMessage} from "@consus/react-ui-v2";

/** @jsxImportSource @emotion/react */

export interface ChangePasswordSuccessPageProps {
    onLoginClick: () => void;
    title?: string;
    message: string;
    buttonText?: string;
    className?: string;
}

//CAMBIAR POR RESULT MESSAGE
export const ChangePasswordSuccessPage = ({
                                              message,
                                              title = '¡Exito!',
                                              buttonText = 'Ingresar',
                                              onLoginClick,
                                              className = ""
                                          }: ChangePasswordSuccessPageProps) => {
    return (<ResultMessage title={title}
                           buttonText={buttonText}
                           message={message}
                           onButtonClick={onLoginClick}
                           className={className}
        />
    )
};

ChangePasswordSuccessPage.propTypes = {
    className: PropTypes.string,
};
