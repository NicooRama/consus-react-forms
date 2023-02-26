import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {FormikDecorator, parseArgs, styledComponentDecorator} from "../../utils/storybook.utils";
import { useTheme } from '@emotion/react';
import * as Yup from 'yup';
import {FormDateInput, FormDateInputProps} from "./FormDateInput";

/** @jsxImportSource @emotion/react */

export default {
    title: 'inputs/FormDateInput',
    component: FormDateInput,
    decorators: [styledComponentDecorator, FormikDecorator(
        {
            schema: {
                date: Yup.string().required("Ingresa una fecha"),
            },
            extraValues: {
                date: new Date(),
            }
        }
    )],
} as ComponentMeta<typeof FormDateInput>;

const Template: ComponentStory<typeof FormDateInput> = (args: FormDateInputProps) => {
    const theme = useTheme();
    return <FormDateInput {...parseArgs(args)} theme={theme}/>
}

export const Primary = Template.bind({});

Primary.args = {
    name: 'date',
    timeName: 'time'
};

Primary.argTypes = {
    theme: {
        table: {
            disable: true,
        },
    },
};
