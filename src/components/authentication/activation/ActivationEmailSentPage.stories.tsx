import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {ActivationEmailSentPage, ActivationEmailSentPageProps} from './ActivationEmailSentPage';
import {parseArgs, styledComponentDecorator} from "../../../utils/storybook.utils";
import {useTheme} from '@emotion/react';

export default {
    title: 'authentication/Activation/ActivationEmailSentPage',
    component: ActivationEmailSentPage,
    decorators: [styledComponentDecorator],
} as ComponentMeta<typeof ActivationEmailSentPage>;

const Template: ComponentStory<typeof ActivationEmailSentPage> = (args: ActivationEmailSentPageProps) => {
    const theme = useTheme();
    return <ActivationEmailSentPage {...parseArgs(args)} theme={theme}/>
}

export const Primary = Template.bind({});

Primary.args = {
    title: "¡Activacion enviada!",
    message: 'Te enviamos un correo electrónico para que puedas activar tu cuenta'
};

Primary.argTypes = {
    theme: {
        table: {
            disable: true,
        },
    },
};
