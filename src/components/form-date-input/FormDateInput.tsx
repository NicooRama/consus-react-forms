import {DatePicker} from "@consus/react-ui-v2";
import {FormControlWrapper} from "../form-control-wrapper/FormControlWrapper";

/** @jsxImportSource @emotion/react */

export interface FormDateInputProps {
    name: string;
    label?: string | any,
    className?: string,
    fast?: boolean,

    [props: string]: any;
}

export const FormDateInput = ({
                                  name = 'date',
                                  label,
                                  fast,
                                  className,
                                  ...props
                              }: FormDateInputProps) => {
    return (<FormControlWrapper name={name} label={label} fast={fast} className={className}>
        {({form, field}: any) => (
            <DatePicker selected={field.value}
                        dateFormat={"dd/MM/yyyy"}
                        showTimeSelect={true}
                        placeholderText={label}
                        inline={false}
                        onChange={(value) => form.setFieldValue(field.name, value)}
                        onBlur={() => form.setFieldTouched(field.name, true)}
                        {...props}
            />
        )}
    </FormControlWrapper>)
};
