import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {defaultSingUpMessages, SignUpForm, SignUpFormProps} from './SignUpForm';
import {useTheme} from '@emotion/react';
import {parseArgs, routerDecorator, styledComponentDecorator} from "../../../utils/storybook.utils";

export default {
    title: 'authentication/Sign up/SignUpForm',
    component: SignUpForm,
    decorators: [routerDecorator, styledComponentDecorator],
} as ComponentMeta<typeof SignUpForm>;

const Template: ComponentStory<typeof SignUpForm> = (args: SignUpFormProps) => {
    const theme = useTheme();
    return <SignUpForm {...parseArgs(args)} theme={theme}/>
}

export const Primary = Template.bind({});

Primary.args = {
    messages: defaultSingUpMessages
};

Primary.argTypes = {
    theme: {
        table: {
            disable: true,
        },
    },
};
