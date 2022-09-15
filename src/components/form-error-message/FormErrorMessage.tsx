import React from 'react';
import {Text} from '@consus/react-ui-v2';

/** @jsxImportSource @emotion/react */

export interface FormErrorMessageProps {
    children: string
}

export const FormErrorMessage = ({children}: FormErrorMessageProps) => {
    return (<Text className={'error-message'} size={'xs'}>{children}</Text>)
};
