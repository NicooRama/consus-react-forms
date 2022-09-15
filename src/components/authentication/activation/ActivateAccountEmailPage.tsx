/** @jsxImportSource @emotion/react */

import {Container} from "@consus/react-ui-v2";
import {EmailForm, emailFormDefaultMessages, EmailFormMessages} from "../email-form/EmailForm";

export interface ActivationPageProps {
    onSubmit: ({username}: { username: string }) => Promise<void>;
    messages?: EmailFormMessages,
    className?: string;
}

export const activationAccountEmailPageMessages = {
    ...emailFormDefaultMessages,
    title: '¡Activemos tu cuenta!',
    button: 'Enviar'
}

export const ActivateAccountEmailPage = ({
                                             messages = activationAccountEmailPageMessages,
                                             onSubmit,
                                             className
                                         }: ActivationPageProps) => {
    return (<Container className={className}>
        <EmailForm messages={messages}
                   onSubmit={onSubmit}/>
    </Container>)
};
