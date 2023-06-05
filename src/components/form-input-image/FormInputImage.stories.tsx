import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {FormInputImage, FormInputImageProps} from './FormInputImage';
import {FormikDecorator, parseArgs, styledComponentDecorator} from "../../utils/storybook.utils";
import {useTheme} from '@emotion/react';

export default {
    title: 'inputs/FormInputImage',
    component: FormInputImage,
    decorators: [FormikDecorator({
        extraValues: {
            image: {
                url: '',
                file: null,
            }
        }
    }), styledComponentDecorator],
} as ComponentMeta<typeof FormInputImage>;

const Template: ComponentStory<typeof FormInputImage> = (args: FormInputImageProps) => {
    const theme = useTheme();
    return <FormInputImage {...parseArgs(args)} theme={theme} />
}

export const Primary = Template.bind({});

Primary.args = {
};

Primary.argTypes = {
    theme: {
        table: {
            disable: true,
        },
    },
};
