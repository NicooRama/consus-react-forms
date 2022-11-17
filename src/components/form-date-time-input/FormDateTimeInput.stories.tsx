import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {FormDateTimeInput, FormDateTimeInputProps} from './FormDateTimeInput';
import {FormikDecorator, parseArgs, styledComponentDecorator} from "../../utils/storybook.utils";
import { useTheme } from '@emotion/react';
import * as Yup from 'yup';

/** @jsxImportSource @emotion/react */

export default {
    title: 'inputs/FormDateTimeInput',
    component: FormDateTimeInput,
    decorators: [styledComponentDecorator, FormikDecorator(
        {
            schema: {
                date: Yup.string().required("Ingresa una fecha"),
                time: Yup.string().required("Selecciona un horario"),
            },
            extraValues: {
                date: new Date(),
                time: '',
            }
        }
    )],
} as ComponentMeta<typeof FormDateTimeInput>;

const Template: ComponentStory<typeof FormDateTimeInput> = (args: FormDateTimeInputProps) => {
    const theme = useTheme();
    return <FormDateTimeInput {...parseArgs(args)} theme={theme}/>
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
