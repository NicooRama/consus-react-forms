import PropTypes from 'prop-types';
import {ConsusTheme} from "@consus/react-ui-v2/lib/styles/theme.interface";
import {FormInput} from "../form-input/FormInput";
import React from "react";
import {FormArrayButton} from "./FormArray";

/** @jsxImportSource @emotion/react */

const styles = (theme: ConsusTheme) => ({
    display: 'flex',
    alignItems: 'center',

    '&.form-array-row + .form-array-row': {
        marginTop: theme.spacing.xs,
    },

    '.form-array-add-button, .form-array-input': {
        marginRight: theme.spacing.xs,
    },

    '.form-array-input': {
        width: '100%',
    }
});

export interface FormArrayRowProps {
    name: string,
    index: number,
    AddButton: FormArrayButton,
    RemoveButton: FormArrayButton,
    placeholder?: string,
    className?: string,
    fast?: boolean,
}

export const FormArrayRow = ({
                                 name,
                                 index,
                                 AddButton,
                                 RemoveButton,
                                 placeholder = 'Valor',
                                 className = "",
                                 fast = true,
                             }: FormArrayRowProps) => {
    return (<div css={styles} key={index} className={`form-array-row ${className}`}>
        <FormInput name={name}
                   className={'form-array-input'}
                   fast={fast}
            // @ts-ignore
                   placeholder={`${placeholder} ${index + 1}`}/>
        <AddButton className={'form-array-add-button'}/>
        <RemoveButton className={'form-array-remove-button'}/>
    </div>)
};

FormArrayRow.propTypes = {
    name: PropTypes.string.isRequired,
    index: PropTypes.number.isRequired,
    AddButton: PropTypes.func.isRequired,
    RemoveButton: PropTypes.func.isRequired,
    fast: PropTypes.bool,
    className: PropTypes.string,
};
