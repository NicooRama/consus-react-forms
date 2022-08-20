import React from 'react';
import {Text} from '@consus/react-ui-v2';

/** @jsxImportSource @emotion/react */

interface Props {
    children: string
}

export const FormErrorMessage = ({children}: Props) => {
    return (<Text className={'error-message'} size={'xs'}>{children}</Text>)
};
