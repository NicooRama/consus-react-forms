import { Checkbox } from "@consus/react-ui-v2";
import {FormControlWrapper} from "../form-control-wrapper/FormControlWrapper";
import {FormControlProps} from "../formControl.props";

/** @jsxImportSource @emotion/react */

export const FormCheckbox = ({
                                 name,
                                 className = "",
                                 label,
                                 fast,
                                 ...props
                             }: FormControlProps) => {
    return (<FormControlWrapper name={name} className={className} fast={fast}>
        {({form, field}: any) => (
            <Checkbox checked={field.value}
                      onChange={(checked) => form.setFieldValue(name, checked)}
                      onBlur={form.handleBlur(name)}
                      name={name}
                      {...props}
            >{label}</Checkbox>
        )}
    </FormControlWrapper>)
};
