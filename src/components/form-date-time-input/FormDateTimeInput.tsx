import {ConsusTheme, DatePicker, mobileMediaQuery} from "@consus/react-ui-v2";
import moment from "moment";
import {OptionSelector} from "@consus/react-ui-v2";
import {getIn, useFormikContext} from "formik";
import {useState} from "react";
import styled from "@emotion/styled";
import {swiperScrollBar} from "@consus/react-ui-v2";
import {FormControlWrapper} from "../form-control-wrapper/FormControlWrapper";
import {generateQuarters} from "./formDateTimeInput.utils";
import {showFormErrors} from "../../utils/form.utils";
import {FormErrorMessage} from "../form-error-message/FormErrorMessage";

/** @jsxImportSource @emotion/react */

export interface FormDateTimeInputProps {
    name?: string;
    timeName?: string;
    label: string;
    timeOptions?: string[];
    theme?: ConsusTheme;
}

const Container = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: row;

  ${mobileMediaQuery} {
    flex-direction: column;
  }
`

const StyledOptionSelector = styled(OptionSelector)`
  ${({theme}: any) => swiperScrollBar(theme)};
`

const defaultTimeOptions: string[] = generateQuarters();

const ErrorMessage = ({name, timeName}: {name: string, timeName?: string}) => {
    const {touched, errors, submitCount} = useFormikContext();
    console.log(touched, submitCount);
    console.log(showFormErrors(touched, errors, submitCount, name), showFormErrors(touched, errors, submitCount, timeName))
    if(showFormErrors(touched, errors, submitCount, name)) {
        return <FormErrorMessage>{getIn(errors, name)}</FormErrorMessage>
    }
    if(timeName && showFormErrors(touched, errors, submitCount, timeName)) {
        return <FormErrorMessage>{getIn(errors, timeName)}</FormErrorMessage>
    }
    return <></>
}

export const FormDateTimeInput = ({
                                      name = 'date',
                                      timeName,
                                      timeOptions = defaultTimeOptions,
                                      label,
                                      theme
                                  }: FormDateTimeInputProps) => {
    const [innerTime, setInnerTime] = useState<string | null>(null);
    const handleChangeDate = (value: Date, values: any, setFieldValue: any) => {
        if (!value) value = new Date();
        const mDate = moment(value);
        const time = getTime(values);
        if (time) {
            const [hours, minutes] = time.split(':');
            mDate.set({h: hours, m: minutes});
        }
        setFieldValue(name, mDate.toDate());
    };

    const handleChangeTime = (time: string, values: any, setFieldValue: any) => {
        setTime(time, setFieldValue)
        const date = getIn(values, name);
        if (!date || !time) return;
        const mDate = moment(date);
        const [hours, minutes] = time.split(':');
        // @ts-ignore
        mDate.set({h: hours, m: minutes});
        setFieldValue(name, mDate.toDate())
    };

    const getTime = (values: any) => {
        if (timeName) {
            return getIn(values, timeName);
        } else {
            return innerTime;
        }
    }

    const setTime = (time: string, setFieldValue: any) => {
        if (timeName) {
            setFieldValue(timeName, time);
        } else {
            setInnerTime(time);
        }
    }

    return (<FormControlWrapper name={name} label={label} errorMessage={<ErrorMessage name={name} timeName={timeName} />}>
        {({form, field}: any) => (
            <Container theme={theme}>
                <DatePicker selected={field.value}
                            dateFormat={"dd/MM/yyyy"}
                            showTimeSelect={false}
                            placeholderText={label}
                            inline={false}
                            onChange={(value) => handleChangeDate(value, form.values, form.setFieldValue)}
                            onBlur={() => form.setFieldTouched(field.name, true)}
                />
                <StyledOptionSelector options={timeOptions}
                                      selected={getTime(form.values)}
                                      onChange={(value: string) => handleChangeTime(value, form.values, form.setFieldValue)}
                                      theme={theme}
                />
            </Container>
        )}
    </FormControlWrapper>)
};
