import PropTypes from 'prop-types';
import {Text, ConsusTheme} from "@consus/react-ui-v2";
import {FastField, Field, getIn} from "formik";
import {showFormErrors} from "../../utils/form.utils";
import {FormControlProps, formControlPropTypes} from "../formControl.props";
import {FormErrorMessage} from "../form-error-message/FormErrorMessage";

/** @jsxImportSource @emotion/react */

const styles = (theme: ConsusTheme) => ({});

export interface FormControlWrapperProps extends FormControlProps {
    children: any,
    errorMessage?: any;
}

export const FormControlWrapper = ({
                                       label,
                                       name,
                                       className = "",
                                       children,
                                       errorMessage: ErrorMessage,
                                       fast = false,
                                   }: FormControlWrapperProps) => {
    const FormikField = fast ? FastField : Field;

    return (<div css={styles} className={className}>
        {label && <label htmlFor={name} className={'form-label'}>{label}</label>}
        <FormikField name={name}>
            {({field, form}: any) => {
                return (
                    <div>
                        {
                            children({form, field})
                        }
                        {
                            !ErrorMessage ?
                                (showFormErrors(form.touched, form.errors, form.submitCount, name) &&
                                    <FormErrorMessage>{getIn(form.errors, name)}</FormErrorMessage>) : ErrorMessage
                        }
                    </div>
                )
            }}
        </FormikField>
    </div>)
};

FormControlWrapper.propTypes = {
    ...formControlPropTypes,
    fast: PropTypes.bool,
    children: PropTypes.any.isRequired,
};
