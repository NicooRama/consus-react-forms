import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {FormSelect, FormSelectProps} from './FormSelect';
import {FormikDecorator, parseArgs} from "../../utils/storybook.utils";

export default {
    title: 'options/FormSelect',
    component: FormSelect,
    decorators: [
        FormikDecorator()
    ]
} as ComponentMeta<typeof FormSelect>;

const Template: ComponentStory<typeof FormSelect> = (args: FormSelectProps) => (
    <FormSelect {...parseArgs(args)} />
)

export const Primary = Template.bind({});

Primary.argTypes = {
    label: {
        control: { type: 'text' }
    }
}

Primary.args = {
    name: 'test',
    options: ["Test 1", "Test 2", "Test 3", "Test 4", "Test 5"]
};
