import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {FormTextArea} from './FormTextArea';
import {FormikDecorator, parseArgs} from "../../utils/storybook.utils";
import {FormControlProps} from "../formControl.props";

export default {
    title: 'inputs/FormTextArea',
    component: FormTextArea,
    decorators: [ FormikDecorator() ],
} as ComponentMeta<typeof FormTextArea>;

const Template: ComponentStory<typeof FormTextArea> = (args: FormControlProps) => (
    <FormTextArea {...parseArgs(args)} />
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
