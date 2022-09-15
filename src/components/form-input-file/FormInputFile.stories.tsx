import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {FormInputFile, FormInputFileProps} from './FormInputFile';
import {FormikDecorator, parseArgs, styledComponentDecorator} from "../../utils/storybook.utils";
import {useTheme} from '@emotion/react';

export default {
    title: 'inputs/FormInputFile',
    component: FormInputFile,
    decorators: [FormikDecorator(), styledComponentDecorator],
} as ComponentMeta<typeof FormInputFile>;

const Template: ComponentStory<typeof FormInputFile> = (args: FormInputFileProps) => {
    const theme = useTheme();
    return <FormInputFile {...parseArgs(args)} theme={theme} />
}

export const Primary = Template.bind({});

Primary.args = {
    label: 'Subir archivo',
    name: 'test'
};

Primary.argTypes = {
    theme: {
        table: {
            disable: true,
        },
    },
};
