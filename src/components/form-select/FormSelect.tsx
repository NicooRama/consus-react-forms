import {Select} from "@consus/react-ui-v2";
import {FormControlProps, formControlPropTypes} from "../formControl.props";
import {FormControlWrapper} from "../form-control-wrapper/FormControlWrapper";

/** @jsxImportSource @emotion/react */

export interface FormSelectProps extends FormControlProps {
    options: any[],
}

export const FormSelect = ({name, label, fast, options, className = "", ...props}: FormSelectProps) => {
    return (<FormControlWrapper name={name} label={label} className={className} fast={fast}>
        {({form, field}: any) => (
            <Select className={`form-input-control`}
                    items={options}
                    onChange={(selectedValue) => {
                        form.setFieldValue(name, selectedValue);
                    }}
                    selected={field.value}
                    {...props}
            />
        )}
    </FormControlWrapper>)
};

FormSelect.propTypes = {
    ...formControlPropTypes
};
