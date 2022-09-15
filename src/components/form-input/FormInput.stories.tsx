import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {FormInput} from './FormInput';
import {FormikDecorator, parseArgs} from "../../utils/storybook.utils";
import {FormControlProps} from "../formControl.props";

export default {
    title: 'inputs/FormInput',
    component: FormInput,
    decorators: [ FormikDecorator() ],
} as ComponentMeta<typeof FormInput>;

const Template: ComponentStory<typeof FormInput> = (args: FormControlProps) => (
    <FormInput {...parseArgs(args)} />
)

export const Primary = Template.bind({});

Primary.argTypes = {
    label: {
        control: { type: 'text' }
    }
}

Primary.args = {
    name: 'test'
};
