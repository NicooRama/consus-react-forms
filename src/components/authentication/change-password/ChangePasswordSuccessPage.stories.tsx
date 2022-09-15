import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {ChangePasswordSuccessPage, ChangePasswordSuccessPageProps} from './ChangePasswordSuccessPage';
import {parseArgs, styledComponentDecorator} from "../../../utils/storybook.utils";
import {useTheme} from '@emotion/react';

export default {
    title: 'authentication/Change password/ChangePasswordSuccessPage',
    component: ChangePasswordSuccessPage,
    decorators: [styledComponentDecorator],
} as ComponentMeta<typeof ChangePasswordSuccessPage>;

const Template: ComponentStory<typeof ChangePasswordSuccessPage> = (args: ChangePasswordSuccessPageProps) => {
    const theme = useTheme();
    return <ChangePasswordSuccessPage {...parseArgs(args)} theme={theme}/>
}

export const Primary = Template.bind({});

Primary.args = {
    message: '¡Contraseña modificada con exito!',
    title: '¡Exito!',
    buttonText: 'Ingresar',
    onLoginClick: () => console.log('login!')
};

Primary.argTypes = {
    theme: {
        table: {
            disable: true,
        },
    },
};
