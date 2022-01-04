import PropTypes from 'prop-types';
import {CheckOptionsSelector, RadioButtonGroup} from "@consus/react-ui-v2";
import {FormControlWrapper} from "../form-control-wrapper/FormControlWrapper";
import {ConsusTheme} from "@consus/react-ui-v2/lib/styles/theme.interface";
import {FormControlProps} from "../formControl.props";

/** @jsxImportSource @emotion/react */

const styles = (theme: ConsusTheme) => ({});

export interface FormRadioGroupProps extends FormControlProps {
    options: any[],
}

export const FormRadioGroup = ({name, label, options, className = "", ...props}: FormRadioGroupProps) => {
    return (<FormControlWrapper name={name} label={label} className={className}>
        {({form, field}: any) => (
            <RadioButtonGroup options={options}
                                  onCheck={(option) => form.setFieldValue(name, option)}
                                  selected={field.value}
                                  {...props}
            />
        )}
    </FormControlWrapper>)
};

FormRadioGroup.propTypes = {
    className: PropTypes.string,
};
