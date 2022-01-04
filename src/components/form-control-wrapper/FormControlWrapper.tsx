import PropTypes from 'prop-types';
import {Body, ConsusTheme, Input} from "@consus/react-ui-v2";
import {Field, getIn} from "formik";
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
                                   }: FormControlWrapperProps) => {
    return (<div css={styles} className={className}>
        {label && <label className={'form-label'}>{label}</label>}
        <Field name={name}>
            {({field, form}: any) => {
                console.log(field, form)

                return  (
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
        </Field>
    </div>)
};

FormControlWrapper.propTypes = {
    ...formControlPropTypes,
    children: PropTypes.any.isRequired,
};
