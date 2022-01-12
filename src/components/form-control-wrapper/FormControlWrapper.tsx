import PropTypes from 'prop-types';
import {Body, ConsusTheme, Input} from "@consus/react-ui-v2";
import {FastField, Field, getIn} from "formik";
import {showFormErrors} from "../../utils/form.utils";
import {FormControlProps, formControlPropTypes} from "../formControl.props";

/** @jsxImportSource @emotion/react */

const styles = (theme: ConsusTheme) => ({});

export interface FormControlWrapperProps extends FormControlProps {
    children: any,
    fast?: boolean,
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
        {label && <label className={'form-label'}>{label}</label>}
        <FormikField name={name}>
            {({field, form}: any) => {
                return (
                    <div>
                        {
                            children({form, field})
                        }
                        {
                            showFormErrors(form.touched, form.errors, form.submitCount, name) &&
                            <Body className={'error-message'} size={'md'}>{getIn(form.errors, name)}</Body>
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
