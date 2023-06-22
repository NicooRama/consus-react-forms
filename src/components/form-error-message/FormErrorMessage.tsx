import React from 'react';
import {Text} from '@consus/react-ui';


export interface FormErrorMessageProps {
    children: string
}

export const FormErrorMessage: React.FC<FormErrorMessageProps> = ({children}) => {
    return (<Text className={'error-message'} size={'xs'}>{children}</Text>)
};
