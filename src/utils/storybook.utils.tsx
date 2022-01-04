import { Button } from "@consus/react-ui-v2";
import {Form, Formik} from "formik";
import * as Yup from 'yup';
import {FormikDebugPanel} from "./form.utils";

export const parseArgs = (args: any) => {
    const parsed: any = {...args};
    delete parsed.abortSignal
    delete parsed.applyLoaders
    delete parsed.canvasElement
    delete parsed.component
    delete parsed.componentId
    delete parsed.initialArgs
    delete parsed.originalStoryFn
    delete parsed.playFunction
    delete parsed.subcomponents
    delete parsed.unboundStoryFn
    delete parsed.undecoratedStoryFn
    return parsed;
}

function range(start: number, end: number) {
    return Array(end - start + 1).fill("").map((_, idx) => start + idx)
}

export const makeControlForRender = (item: any, key: string) => (
    {
        options: Object.keys(item),
        defaultValue: key,
        control: { type: 'select' },
    }
)

export const makeControlForObjectArray = (
    items: any[],
    key: string,
    type = 'select',
    defaultValue: any = null,
) => {
    return {
        options: range(0, items.length -1),
        mapping: items,
        control: {
            type,
            labels: items.reduce((acumm, value, index) => {
                acumm[index] = value[key];
                return acumm;
            }, {}),
        },
        defaultValue,
    }
}

const handleSubmit = (values: any) => {
    console.log(values);
}

export const FormikDecorator = (Story: any) => (
    <Formik
        initialValues={{
            test: '',
            multiTest: [],
        }}
        validationSchema={Yup.object().shape({
            test: Yup.string().required("Ingrese un nombre"),
            multiTest: Yup.array(),
        })}
        enableReinitialize={true}
        onSubmit={handleSubmit}
    >
        {({
              handleSubmit,
              isSubmitting,
              values,
              errors
          }) => (
            <Form>
                <div style={{display: 'grid', gridGap: 16}}>
                    <Story />
                    {/** @ts-ignore **/}
                    <Button type={'submit'} onClick={handleSubmit}>Aceptar</Button>
                    <FormikDebugPanel values={values} errors={errors} />
                </div>
            </Form>
        )}
    </Formik>
);
