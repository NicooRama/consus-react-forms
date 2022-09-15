import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {FormArray, FormArrayProps} from './FormArray';
import {parseArgs} from "../../utils/storybook.utils";
import {FormikDecorator} from "../../utils/storybook.utils";
import {FormArrayRow} from "./FormArrayRow";

export default {
    title: 'miscellaneous/FormArray',
    component: FormArray,
    decorators: [FormikDecorator()]
} as ComponentMeta<typeof FormArray>;

const Template: ComponentStory<typeof FormArray> = (args: FormArrayProps) => (
    <FormArray {...parseArgs(args)} onNewElement={() => ''}>
        {
            FormArrayRow
        }
    </FormArray>
)

export const Primary = Template.bind({});

Primary.args = {
    name: 'multiTest'
};
