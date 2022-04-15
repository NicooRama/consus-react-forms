import PropTypes from 'prop-types';
import {CheckOptionsSelector, ConsusTheme} from "@consus/react-ui-v2";
import {FormControlWrapper} from "../form-control-wrapper/FormControlWrapper";
import {FormControlProps} from "../formControl.props";

/** @jsxImportSource @emotion/react */

const styles = (theme: ConsusTheme) => ({});

export interface FormCheckOptionSelectorProps extends FormControlProps {
    options: any[],
    onChange?: () => void,
    [props: string]: any;
}

export const FormCheckOptionSelector = ({
                                            name,
                                            label,
                                            options,
                                            onChange,
                                            className = "",
                                            fast,
                                            ...props
                                        }: FormCheckOptionSelectorProps) => {
    const handleChange = (setFieldValue: any) => ((selecteds: any) => {
        setFieldValue(name, selecteds)
    });

    return (<FormControlWrapper name={name} label={label} fast={fast}>
            {({form, field}: any) => (
                <CheckOptionsSelector options={options}
                                      onChange={onChange || handleChange(form.setFieldValue)}
                                      selecteds={field.value}
                                      {...props}
                />
            )}
        </FormControlWrapper>
    )
};

FormCheckOptionSelector.propTypes = {
    className: PropTypes.string,
};
