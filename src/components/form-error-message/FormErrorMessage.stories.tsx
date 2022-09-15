import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {FormErrorMessage, FormErrorMessageProps} from './FormErrorMessage';
import {useTheme} from '@emotion/react';
import {parseArgs, styledComponentDecorator} from "../../utils/storybook.utils";

export default {
    title: 'miscellaneous/FormErrorMessage',
    component: FormErrorMessage,
    decorators: [styledComponentDecorator],
} as ComponentMeta<typeof FormErrorMessage>;

const Template: ComponentStory<typeof FormErrorMessage> = (args: FormErrorMessageProps) => {
    const theme = useTheme();
    return <FormErrorMessage {...parseArgs(args)} theme={theme}/>
}

export const Primary = Template.bind({});

Primary.args = {
    children: 'An error message'
};

Primary.argTypes = {
    theme: {
        table: {
            disable: true,
        },
    },
};
