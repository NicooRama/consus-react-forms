import React from 'react';
import {Text} from '@consus/react-ui';
import styled from 'styled-components';

const StyledText = styled(Text)`
    margin-top: ${({theme}: any) => theme.spacing.xxs}px;
`

export interface FormErrorMessageProps {
    children: string
}

export const FormErrorMessage: React.FC<FormErrorMessageProps> = ({children}) => {
    return (<StyledText color={'error.normal'} size={'xs'}>{children}</StyledText>)
};
