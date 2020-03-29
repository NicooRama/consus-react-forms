import React from 'react';
import {storiesOf} from '@storybook/react';
import {jsxDecorator} from 'storybook-addon-jsx';
import {text, select, number, boolean, withKnobs} from '@storybook/addon-knobs';

import * as Yup from "yup";
import {Form, withFormik} from "formik";
import {ConsusFormArray} from "./ConsusFormArray";
import {FieldRowForm} from "./FieldRowForm";
import {Field} from "formik";
import {ConsusFormField} from "..";


const DisplayForm = ({values}) => {
    return <div>
        {
            JSON.stringify(values)
        }
    </div>;
};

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
            <ConsusFormArray name={`observationsContainer.observations`} values={values} newValueConstructor={String}
                             title={"Observaciones"}>
                <FieldRowForm showNumber={false}
                              touched={touched}
                              errors={errors}
                              isSubmitting={isSubmitting}
                              component={'input'}
                              componentProps={{
                                  maxLength: 500
                              }}
                />
            </ConsusFormArray>
            <button type={"submit"}>Aceptar</button>
            <DisplayForm values={values}/>
        </Form>
    )
};
const formikOptions = {
    mapPropsToValues: () => ({
        name: '',
        selfObservations: [],
        observationsContainer: {
            observations: [],
        }
    }),
    validationSchema: Yup.object().shape({
        name: Yup.string().required("Ingrese un nombre"),
        observationsContainer: Yup.object().shape({
            observations: Yup.array().of(Yup.string().required("Ingrese una descripcion"))
        })
    }),
    handleSubmit: (values) => {
        console.log(values);
    }

};
const Component = withFormik(formikOptions)(EmbbebedComponent);
// const ComponentWithObjects = withFormik(formikOptions)(EmbbebedComponentWithObjects);

storiesOf('ConsusFormArray', module)
    .addDecorator(jsxDecorator)
    .addDecorator(withKnobs)
    .add('standard', () => (
        <Component/>
    ))
    // .add('with objects', () => (
    //     <ComponentWithObjects/>
    // ));
