import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {EmailForm, EmailFormProps} from './EmailForm';
import {useTheme} from '@emotion/react';
import {FormikDecorator, parseArgs, styledComponentDecorator} from "../../../utils/storybook.utils";

export default {
    title: 'authentication/EmailForm',
    component: EmailForm,
    decorators: [FormikDecorator({showButton: false}), styledComponentDecorator],
} as ComponentMeta<typeof EmailForm>;

const Template: ComponentStory<typeof EmailForm> = (args: EmailFormProps) => {
    const theme = useTheme();
    return <EmailForm {...parseArgs(args)} theme={theme}/>
}

export const Primary = Template.bind({});

Primary.args = {
    name: 'test',
    messages: {
        title: 'Ingresa tu correo electrónico',
        mail: {
            error: {
                empty: 'Ingrese una dirección de correo electrónico',
            },
            label: 'Correo electrónico'
        },
        button: 'Aceptar'
    }
};

Primary.argTypes = {
    theme: {
        table: {
            disable: true,
        },
    },
};
