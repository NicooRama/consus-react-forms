import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {FormRichInput, FormRichInputProps} from './FormRichInput';
import {useTheme} from '@emotion/react';
import {FormikDecorator, parseArgs} from "../../utils/storybook.utils";

export default {
    title: 'inputs/FormRichInput',
    component: FormRichInput,
    decorators: [FormikDecorator()],
} as ComponentMeta<typeof FormRichInput>;

const Template: ComponentStory<typeof FormRichInput> = (args: FormRichInputProps) => {
    const theme = useTheme();
    return <FormRichInput {...parseArgs(args)} theme={theme}/>
}

export const Primary = Template.bind({});

Primary.argTypes = {
    label: {
        control: { type: 'text' }
    }
}

Primary.args = {
    name: 'test'
};
