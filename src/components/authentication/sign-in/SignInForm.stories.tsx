import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {SignInForm, signInFormDefaultMessages, SignInFormProps} from './SignInForm';
import {useTheme} from '@emotion/react';
import {parseArgs, routerDecorator, styledComponentDecorator} from "../../../utils/storybook.utils";

export default {
    title: 'authentication/Sign in/SignInForm',
    component: SignInForm,
    decorators: [routerDecorator, styledComponentDecorator],
} as ComponentMeta<typeof SignInForm>;

const Template: ComponentStory<typeof SignInForm> = (args: SignInFormProps) => {
    const theme = useTheme();
    return <SignInForm {...parseArgs(args)} theme={theme}/>
}

export const Primary = Template.bind({});

Primary.args = {
    messages: signInFormDefaultMessages,
    recoverPasswordLink: "/cuenta/recuperar-contrasena",
    activateAccountLink: "/cuenta/reenviar-activacion"
};

Primary.argTypes = {
    theme: {
        table: {
            disable: true,
        },
    },
};
