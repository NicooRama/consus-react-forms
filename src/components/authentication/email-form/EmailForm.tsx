import {Button, ConsusTheme, LoaderWrapper, Text, FormFrame} from "@consus/react-ui-v2"
import {Form, Formik} from "formik"
import * as Yup from 'yup';
import { StandardValidations } from "../../../validations/standard.validations";
import { FormInput } from "../../form-input/FormInput";

/** @jsxImportSource @emotion/react */
const styles = (theme: ConsusTheme) => ({
    display: 'grid',
    gridTemplateColumns: '1fr',
    gridGap: theme.spacing.sm,
    '.form-title': {
        textAlign: 'center',
    }
})

interface EmailFormProps {
    onSubmit: (values: object) => Promise<void>;
    icon: { path: string, viewBox: string };
    messages: {
        title: string;
        mail: {
            error: {
                empty: string;
            },
            label: string;
        },
        button: string
    }
}

export const emailFormDefaultMessages = {
    title: '',
    mail: {
        error: {
            empty: 'Ingrese una dirección de correo electrónico',
        },
        label: 'Correo electrónico'
    },
    button: ''
}

export const EmailForm = ({
                              icon,
                              onSubmit,
                              messages = emailFormDefaultMessages,
                          }: EmailFormProps) => {
    const handleSubmit = async (values: any, {setSubmitting}: any) => {
        try {
            await onSubmit(values);
        } catch (e) {
            setSubmitting(false);
            throw(e);
        }
    }

    const validationSchema = () => {
        return Yup.object().shape({
            username: StandardValidations.mail(messages.mail.error.empty),
        })
    }

    return <Formik
        initialValues={{username: ''}}
        validationSchema={validationSchema()}
        enableReinitialize={true}
        onSubmit={handleSubmit}
    >
        {({
              handleSubmit,
              isSubmitting,
          }) => (
            <FormFrame icon={icon}>
                { /** @ts-ignore **/}
                <Form css={styles}>
                    <Text size={'lg'} weight={'semiBold'} className={'form-title'}>{messages.title}</Text>
                    <FormInput type={'email'} maxLength={100} name={'username'} label={messages.mail.label}/>
                    <LoaderWrapper loading={isSubmitting} center={true}>
                        <Button type={'submit'} onClick={handleSubmit}>{messages.button}</Button>
                    </LoaderWrapper>
                </Form>
            </FormFrame>
        )}
    </Formik>
}
