import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {FormRadioGroup, FormRadioGroupProps} from './FormRadioGroup';
import {FormikDecorator, parseArgs} from "../../utils/storybook.utils";

export default {
    title: 'options/FormRadioGroup',
    component: FormRadioGroup,
    decorators: [FormikDecorator()]
} as ComponentMeta<typeof FormRadioGroup>;

const Template: ComponentStory<typeof FormRadioGroup> = (args: FormRadioGroupProps) => (
    <FormRadioGroup {...parseArgs(args)} />
)

export const Primary = Template.bind({});

Primary.argTypes = {
    label: {
        control: { type: 'text' }
    }
}

Primary.args = {
    name: 'test',
    options: ["Item 1", "Item 2", "Item 3", "Item 4", "Item 5"]
};
