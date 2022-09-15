import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {FormControlWrapper, FormControlWrapperProps} from './FormControlWrapper';
import {useTheme} from '@emotion/react';
import {FormikDecorator, parseArgs, styledComponentDecorator} from "../../utils/storybook.utils";

export default {
    title: 'miscellaneous/FormControlWrapper',
    component: FormControlWrapper,
    decorators: [FormikDecorator, styledComponentDecorator],
} as ComponentMeta<typeof FormControlWrapper>;

const Template: ComponentStory<typeof FormControlWrapper> = (args: FormControlWrapperProps) => {
    const theme = useTheme();
    return <FormControlWrapper {...parseArgs(args)} theme={theme}/>
}

export const Primary = Template.bind({});

Primary.args = {};

Primary.argTypes = {
    theme: {
        table: {
            disable: true,
        },
    },
};
