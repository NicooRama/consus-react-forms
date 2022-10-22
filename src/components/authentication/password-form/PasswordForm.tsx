import PropTypes from 'prop-types';
import {Form, Formik} from "formik";
import {Button, ConsusTheme, LoaderWrapper, Text, FormFrame, fontAwesomeToIcon} from "@consus/react-ui-v2"
import * as Yup from 'yup';
import {faLock} from "@fortawesome/free-solid-svg-icons";
import { FormInput } from '../../form-input/FormInput';
import { passwordValidation } from '../authentication.validations';

/** @jsxImportSource @emotion/react */

const styles = (theme: ConsusTheme) => ({
    display: 'grid',
    gridTemplateColumns: '1fr',
    gridGap: theme.spacing.sm,
    '.form-title': {
        textAlign: 'center',
    }
});

export interface PasswordFormProps {
    onSubmit: (values: object) => Promise<void>;
    messages?: {
        title: string,
        password: {
            error: {
                empty: string,
                min: string,
                max: string,
            },
            label: string,

        },
        button: string
    }
}

export const passwordFormDefaultMessages = {
    title: 'Ingresa tu contraseña',
    password: {
        error: {
            empty: 'Ingrese una contraseña',
            min: 'La contraseña debe tener al menos 6 caracteres',
            max: 'La contraseña debe tener como maximo 16 caracteres',
        },
        label: 'Contraseña',
    },
    button: 'Guardar'
}

export const PasswordForm = ({onSubmit, messages = passwordFormDefaultMessages}: PasswordFormProps) => {
    const handleSubmit = async (values: any, {setSubmitting}: any) => {
        try {
            await onSubmit(values);
        } catch (e) {
            setSubmitting(false);
            throw(e);
        }
    }

    return <Formik
        initialValues={{password: ''}}
        validationSchema={Yup.object().shape({
            password: passwordValidation(messages.password.error.min, messages.password.error.max, messages.password.error.empty)
        })}
        enableReinitialize={true}
        onSubmit={handleSubmit}
    >
        {({
              handleSubmit,
              isSubmitting,
          }) => (
            <FormFrame icon={fontAwesomeToIcon(faLock)}>
                { /** @ts-ignore **/}
                <Form css={styles}>
                    <Text size={'lg'} weight={'semiBold'} className={'form-title'}>{messages.title}</Text>
                    <FormInput type={'password'} maxLength={16} name={'password'} label={messages.password.label}/>
                    <LoaderWrapper loading={isSubmitting} center={true}>
                        <Button type={'submit'} onClick={handleSubmit}>{messages.button}</Button>
                    </LoaderWrapper>
                </Form>
            </FormFrame>
        )}
    </Formik>
};

PasswordForm.propTypes = {
    onSubmit: PropTypes.func.isRequired,
};
