import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {FormCheckOptionSelector, FormCheckOptionSelectorProps} from './FormCheckOptionSelector';
import {FormikDecorator, parseArgs} from "../../utils/storybook.utils";

export default {
    title: 'options/FormCheckOptionSelector',
    component: FormCheckOptionSelector,
    decorators: [
        FormikDecorator()
    ]
} as ComponentMeta<typeof FormCheckOptionSelector>;

const Template: ComponentStory<typeof FormCheckOptionSelector> = (args: FormCheckOptionSelectorProps) => (
    <FormCheckOptionSelector {...parseArgs(args)} />
)

export const Primary = Template.bind({});

Primary.argTypes = {
    label: {
        control: { type: 'text' }
    }
}

Primary.args = {
    name: 'multiTest',
    options: ["Test 1", "Test 2", "Test 3", "Test 4", "Test 5"]
};
