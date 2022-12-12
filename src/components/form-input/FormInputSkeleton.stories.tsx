import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {FormInputSkeleton, FormInputSkeletonProps} from './FormInputSkeleton';
import {useTheme} from '@emotion/react';
import {parseArgs, styledComponentDecorator} from "../../utils/storybook.utils";

export default {
    title: 'inputs/FormInput/FormInputSkeleton',
    component: FormInputSkeleton,
    decorators: [styledComponentDecorator],
} as ComponentMeta<typeof FormInputSkeleton>;

const Template: ComponentStory<typeof FormInputSkeleton> = (args: FormInputSkeletonProps) => {
    const theme = useTheme();
    return <FormInputSkeleton {...parseArgs(args)} theme={theme}/>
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
