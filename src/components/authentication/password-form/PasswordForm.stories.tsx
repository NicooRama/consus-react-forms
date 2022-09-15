import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {PasswordForm, passwordFormDefaultMessages, PasswordFormProps} from './PasswordForm';
import {FormikDecorator, parseArgs, styledComponentDecorator} from "../../../utils/storybook.utils";
import {useTheme} from '@emotion/react';

export default {
    title: 'authentication/PasswordForm',
    component: PasswordForm,
    decorators: [FormikDecorator({showButton: false}), styledComponentDecorator],
} as ComponentMeta<typeof PasswordForm>;

const Template: ComponentStory<typeof PasswordForm> = (args: PasswordFormProps) => {
    const theme = useTheme();
    return <PasswordForm {...parseArgs(args)} theme={theme}/>
}

export const Primary = Template.bind({});

Primary.args = {
    name: 'test',
    messages: passwordFormDefaultMessages
}

Primary.argTypes = {
    theme: {
        table: {
            disable: true,
        },
    },
};
