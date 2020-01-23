import React from 'react';
import {storiesOf} from '@storybook/react';
import {jsxDecorator} from 'storybook-addon-jsx';
import {text, select, number, boolean, withKnobs} from '@storybook/addon-knobs';

import {FormikHandlerWrapper} from "./FormikHandlerWrapper";
import * as Yup from "yup";
import {Form, withFormik} from "formik";
import {Field} from "formik";
import {ConsusFormField} from "../..";

const EmbbebedComponent = ({
                               values,
                               setFieldValue,
                               setFieldTouched,
                               touched,
                               errors,
                               isSubmitting,
                           }) => {
    return (
        <Form>
            <ConsusFormField
                className={text('Custom class', 'custom-class')}
                touched={touched}
                errors={errors}
                submitting={isSubmitting}
                name={"name"}
                label={"Nombre"}
            >
                <FormikHandlerWrapper onChange={setFieldValue} onBlur={setFieldTouched}
                name={"name"}>
                    <Field type={"text"}/>
                </FormikHandlerWrapper>
            </ConsusFormField>
            <button type={"submit"}>Aceptar</button>
            <div>
                {
                    JSON.stringify(values)
                }
            </div>
        </Form>
    )
};

const Component = withFormik({
    mapPropsToValues: () => ({
        name: '',
    }),
    validationSchema: Yup.object().shape({
        name: Yup.string().required("Ingrese un nombre"),
    }),
    handleSubmit: (values) => {
        console.log(values);
    }

})(EmbbebedComponent);

storiesOf('FormikHandlerWrapper', module)
    .addDecorator(jsxDecorator)
    .addDecorator(withKnobs)
    .add('standard', () => (
        <Component/>
    ));
