import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {
    RecoverPasswordEmailPage,
    recoverPasswordEmailPageDefaultMessages,
    RecoverPasswordEmailPageProps
} from './RecoverPasswordEmailPage';
import {parseArgs, styledComponentDecorator} from "../../../utils/storybook.utils";
import {useTheme} from '@emotion/react';

export default {
    title: 'authentication/Change password/RecoverPasswordEmailPage',
    component: RecoverPasswordEmailPage,
    decorators: [styledComponentDecorator],
} as ComponentMeta<typeof RecoverPasswordEmailPage>;

const Template: ComponentStory<typeof RecoverPasswordEmailPage> = (args: RecoverPasswordEmailPageProps) => {
    const theme = useTheme();
    return <RecoverPasswordEmailPage {...parseArgs(args)} theme={theme}/>
}

export const Primary = Template.bind({});

Primary.args = {
    messages: recoverPasswordEmailPageDefaultMessages
};

Primary.argTypes = {
    theme: {
        table: {
            disable: true,
        },
    },
};
