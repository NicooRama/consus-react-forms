import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {FormTypeahead, FormTypeaheadProps} from './FormTypeahead';
import {FormikDecorator, parseArgs} from "../../utils/storybook.utils";

export default {
    title: 'inputs/FormTypeahead',
    component: FormTypeahead,
    decorators: [FormikDecorator()]
} as ComponentMeta<typeof FormTypeahead>;

const Template: ComponentStory<typeof FormTypeahead> = (args: FormTypeaheadProps) => (
    <FormTypeahead {...parseArgs(args)} />
)

export const Primary = Template.bind({});
export const Multi = Template.bind({});

Primary.args = {
    name: 'test',
    options: ["Item 1","Item 2","Item 3","Item 4","Item 5"]
};

Multi.args = {
    name: 'multiTest',
    multiple: true,
    options: ["Item 1","Item 2","Item 3","Item 4","Item 5"]
};
