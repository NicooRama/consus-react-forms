import React from 'react';
import {storiesOf} from '@storybook/react';
import {jsxDecorator} from 'storybook-addon-jsx';
import {text, select, number, boolean, withKnobs} from '@storybook/addon-knobs';

import {ConsusFormClickOptions} from "./ConsusFormClickOptions";
import * as Yup from "yup";
import {Form, withFormik} from "formik/dist/index";

const options = ["Item 1", "Item 2", "Item 3", "Item 4"];
const objects = [{
    name: "item1",
    description: "Item 1",
}, {
    name: "item2",
    description: "Item 2",
}, {
    name: "item3",
    description: "Item 3",
}, {
    name: "item4",
    description: "Item 4",
},
];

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
            <ConsusFormClickOptions options={options}
                                    value={values.name}
                                    onBlur={setFieldTouched}
                                    setFieldValue={setFieldValue}
                                    touched={touched}
                                    errors={errors}
                                    submitting={isSubmitting}
                                    name={"name"}
                                    label={"Nombre"}
            />
            <button type={"submit"}>Aceptar</button>
            <DisplayForm values={values}/>
        </Form>
    )
};

const EmbbebedComponentWithObjects = ({
                               values,
                               touched,
                               errors,
                               isSubmitting,
                               setFieldValue,
                               setFieldTouched
                           }) => {
    return (
        <Form>
            <ConsusFormClickOptions options={objects}
                                    value={values.name}
                                    onBlur={setFieldTouched}
                                    setFieldValue={setFieldValue}
                                    touched={touched}
                                    errors={errors}
                                    submitting={isSubmitting}
                                    name={"name"}
                                    label={"Nombre"}
                                    display={text('Display', 'description')}
            />
            <button type={"submit"}>Aceptar</button>
            <DisplayForm values={values}/>
        </Form>
    )
};

const formikOptions = {
    mapPropsToValues: () => ({
        name: '',
    }),
    validationSchema: Yup.object().shape({
        name: Yup.string().required("Ingrese un nombre"),
    }),
    handleSubmit: (values) => {
        console.log(values);
    }

};
const Component = withFormik(formikOptions)(EmbbebedComponent);
const ComponentWithObjects = withFormik(formikOptions)(EmbbebedComponentWithObjects);

storiesOf('ConsusFormClickOptions', module)
    .addDecorator(jsxDecorator)
    .addDecorator(withKnobs)
    .add('standard', () => (
        <Component/>
    ))
    .add('with objects', () => (
        <ComponentWithObjects/>
    ));
