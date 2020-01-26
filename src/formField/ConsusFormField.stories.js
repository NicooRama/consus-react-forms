import React from 'react';
import {storiesOf} from '@storybook/react';
import {jsxDecorator} from 'storybook-addon-jsx';
import {text, select, number, boolean, withKnobs} from '@storybook/addon-knobs';

import {ConsusFormField} from "./ConsusFormField";
import {Field, Form, withFormik} from "formik";
import * as Yup from "yup";

const EmbbebedComponent = ({
                               values,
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
                fixTooltip={true}
            >
                <Field type={"text"} maxLength={100}/>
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

storiesOf('ConsusFormField', module)
    .addDecorator(jsxDecorator)
    .addDecorator(withKnobs)
    .add('standard', () => (
            <Component/>
    ));
