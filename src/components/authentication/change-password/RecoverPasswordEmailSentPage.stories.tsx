import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';
import {parseArgs, styledComponentDecorator} from "../../../utils/storybook.utils";

import {RecoverPasswordEmailSentPage, RecoverPasswordEmailSentPageProps} from './RecoverPasswordEmailSentPage';
import {useTheme} from '@emotion/react';

export default {
    title: 'authentication/Change password/RecoverPasswordEmailSentPage',
    component: RecoverPasswordEmailSentPage,
    decorators: [styledComponentDecorator],
} as ComponentMeta<typeof RecoverPasswordEmailSentPage>;

const Template: ComponentStory<typeof RecoverPasswordEmailSentPage> = (args: RecoverPasswordEmailSentPageProps) => {
    const theme = useTheme();
    return <RecoverPasswordEmailSentPage {...parseArgs(args)} theme={theme}/>
}

export const Primary = Template.bind({});

Primary.args = {
    title: "¡Recuperación en camino!",
    message: 'Hemos enviado un correo electrónico con las instrucciones'
};

Primary.argTypes = {
    theme: {
        table: {
            disable: true,
        },
    },
};
