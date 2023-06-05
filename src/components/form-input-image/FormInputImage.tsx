/** @jsxImportSource @emotion/react */
import {mobileMediaQuery} from '@consus/react-ui-v2';
import styled from '@emotion/styled';
import {getIn, useFormikContext} from 'formik';
import {FormInput} from "../form-input/FormInput";
import {FormInputFile} from "../form-input-file/FormInputFile";
import { useTheme } from '@emotion/react';

const Container = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.sm}px;
  align-items: flex-end;

  div:first-of-type {
    flex-grow: 1;
  }

  ${mobileMediaQuery} {
    span {
      &.with-children {
        width: auto;
        height: 24px;
      }
    ;

      .children {
        display: none;
      }
    ;
    }
  }
`

export interface FormInputImageProps {
    input?: {
        name: string;
        label: string;
    },
    file?: {
        name: string;
        label: string;
    },
    maxSize: number;
}

export const FormInputImage = ({
                                   input = {
                                       label: 'Url Imagen',
                                       name: 'image.url'
                                   },
                                   file = {
                                       label: 'Subir imagen',
                                       name: 'image.file',
                                   },
                                   maxSize,
                               }: FormInputImageProps) => {
    const {values} = useFormikContext<any>();
    const theme = useTheme();

    return (<Container theme={theme}>
        <FormInput label={input.label}
                   name={input.name}
                   disabled={!!getIn(values, file.name)}
        />
        <FormInputFile label={file.label} name={file.name} maxSize={maxSize}/>
    </Container>)
};
