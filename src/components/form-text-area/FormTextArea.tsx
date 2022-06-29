/** @jsxImportSource @emotion/react */
import {Input} from "@consus/react-ui-v2";
import {FormControlProps, formControlPropTypes} from "../formControl.props";
import {FormControlWrapper} from "../form-control-wrapper/FormControlWrapper";

//TODO: add custom on change handler
export const FormTextArea = ({
                              name,
                              className = "",
                              label,
                              fast,
                              changeHandler = (value: string) => value,
                              ...props
                          }: FormControlProps) => {
    const onTextChange = (formHandleChange: any) => (value: string) => {
        const decoratedValue = changeHandler(value);
        formHandleChange(decoratedValue);
    }

    return (
        <FormControlWrapper name={name} label={label} className={className} fast={fast}>
            {({form, field}: any) => (
                <Input className={'form-input-control'}
                       onTextChange={onTextChange(form.handleChange(name))}
                       onBlur={form.handleBlur(name)}
                       value={field.value}
                       name={name}
                       tag={'textarea'}
                       rows={5}
                       {...props}/>
            )}
        </FormControlWrapper>
    )
};

FormTextArea.propTypes = {
    ...formControlPropTypes,
};

