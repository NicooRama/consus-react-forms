import PropTypes from 'prop-types';
import {Text, ConsusTheme} from "@consus/react-ui-v2";
import {FastField, Field, getIn} from "formik";
import {showFormErrors} from "../../utils/form.utils";
import {FormControlProps, formControlPropTypes} from "../formControl.props";

/** @jsxImportSource @emotion/react */

const styles = (theme: ConsusTheme) => ({});

export interface FormControlWrapperProps extends FormControlProps {
    children: any,
}

export const FormControlWrapper = ({
                                       label,
                                       name,
                                       className = "",
                                       children,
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
                            showFormErrors(form.touched, form.errors, form.submitCount, name) &&
                            <Text className={'error-message'} size={'xs'}>{getIn(form.errors, name)}</Text>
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
