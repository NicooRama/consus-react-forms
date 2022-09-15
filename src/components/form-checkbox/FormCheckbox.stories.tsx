import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {FormCheckbox} from './FormCheckbox';
import {FormikDecorator, parseArgs} from "../../utils/storybook.utils";
import {FormControlProps} from "../formControl.props";

export default {
    title: 'options/FormCheckbox',
    component: FormCheckbox,
    decorators: [ FormikDecorator() ],
} as ComponentMeta<typeof FormCheckbox>;

const Template: ComponentStory<typeof FormCheckbox> = (args: FormControlProps) => {
    return <FormCheckbox {...parseArgs(args)}/>
}

export const Primary = Template.bind({});

Primary.argTypes = {
    label: {
        control: { type: 'text' }
    }
}

Primary.args = {
    name: 'booleanTest',
    label: 'checkbox'
};
