import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {FormRadioGroupSkeleton, FormRadioGroupSkeletonProps} from './FormRadioGroupSkeleton';
import {useTheme} from '@emotion/react';
import {parseArgs, styledComponentDecorator} from "../../utils/storybook.utils";

export default {
    title: 'options/FormRadioGroup/FormRadioGroupSkeleton',
    component: FormRadioGroupSkeleton,
    decorators: [styledComponentDecorator],
} as ComponentMeta<typeof FormRadioGroupSkeleton>;

const Template: ComponentStory<typeof FormRadioGroupSkeleton> = (args: FormRadioGroupSkeletonProps) => {
    const theme = useTheme();
    return <FormRadioGroupSkeleton {...parseArgs(args)} theme={theme}/>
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
