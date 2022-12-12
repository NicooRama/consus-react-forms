import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {FormRichInputSkeleton, FormRichInputSkeletonProps} from './FormRichInputSkeleton';
import {useTheme} from '@emotion/react';
import {parseArgs, styledComponentDecorator} from "../../utils/storybook.utils";

export default {
    title: 'inputs/FormRichInput/FormRichInputSkeleton',
    component: FormRichInputSkeleton,
    decorators: [styledComponentDecorator],
} as ComponentMeta<typeof FormRichInputSkeleton>;

const Template: ComponentStory<typeof FormRichInputSkeleton> = (args: FormRichInputSkeletonProps) => {
    const theme = useTheme();
    return <FormRichInputSkeleton {...parseArgs(args)} theme={theme}/>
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
