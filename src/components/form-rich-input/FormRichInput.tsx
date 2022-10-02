/** @jsxImportSource @emotion/react */

import { FormControlWrapper } from "../form-control-wrapper/FormControlWrapper";
import {RichInput} from '@consus/react-ui-v2';
import {FormControlProps} from "../formControl.props";

export interface FormRichInputProps extends Omit<FormControlProps, 'fast'> {};

export const FormRichInput = ({
                                  name,
                                  className = "",
                                  label,
                                  ...props
                              }: FormRichInputProps) => {
    return (<FormControlWrapper name={name} label={label} className={className}>
        {({form, field}: any) => (
            <RichInput onChange={form.handleChange(name)}
                       onBlur={form.handleBlur(name)}
                       initialValue={field.value}
                       name={name}
                       {...props}
            />
        )}
    </FormControlWrapper>)
};
