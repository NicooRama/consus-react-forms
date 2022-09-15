import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {
    ActivateAccountEmailPage,
    activationAccountEmailPageMessages,
    ActivationPageProps
} from './ActivateAccountEmailPage';
import {useTheme} from '@emotion/react';
import {parseArgs, styledComponentDecorator} from "../../../utils/storybook.utils";

export default {
    title: 'authentication/Activation/ActivateAccountEmailPage',
    component: ActivateAccountEmailPage,
    decorators: [styledComponentDecorator],
} as ComponentMeta<typeof ActivateAccountEmailPage>;

const Template: ComponentStory<typeof ActivateAccountEmailPage> = (args: ActivationPageProps) => {
    const theme = useTheme();
    return <ActivateAccountEmailPage {...parseArgs(args)} theme={theme}/>
}

export const Primary = Template.bind({});

Primary.args = {
    messages: activationAccountEmailPageMessages
};

Primary.argTypes = {
    theme: {
        table: {
            disable: true,
        },
    },
};
