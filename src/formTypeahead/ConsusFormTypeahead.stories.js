import React from 'react';
import {storiesOf} from '@storybook/react';
import {jsxDecorator} from 'storybook-addon-jsx';
import {text, select, number, boolean, withKnobs} from '@storybook/addon-knobs';

import {ConsusFormTypeahead} from "./ConsusFormTypeahead";
import * as Yup from "yup";
import {Form, withFormik} from "formik";
import {ConsusFormField} from "..";

const options = ["Item 1", "Item 2", "Item 3", "Item 4"];

const EmbbebedComponent = ({
                               values,
                               touched,
                               errors,
                               isSubmitting,
                               setFieldValue,
                               setFieldTouched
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
                <ConsusFormTypeahead options={options}
                                     value={values.name}
                                     onChange={setFieldValue}
                                     onBlur={setFieldTouched}
                                     handleOnInputChange={true}
                                     isMulti={false}
                />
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

storiesOf('ConsusFormTypeahead', module)
    .addDecorator(jsxDecorator)
    .addDecorator(withKnobs)
    .add('standard', () => (
        <Component/>
    ));

