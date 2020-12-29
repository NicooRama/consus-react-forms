import React from 'react';
import PropTypes from 'prop-types';
import {Typeahead} from 'react-bootstrap-typeahead'; // ES2015
import 'react-bootstrap-typeahead/css/Typeahead.css';

import {handleBlur as tunedHandleBlur} from "../handlers";

import {ConsusFormConfig} from "../config";

export const ConsusFormTypeahead = React.memo(({
                                                   name,
                                                   className = '',
                                                   value,
                                                   isMulti = false,
                                                   handleOnInputChange = false,
                                                   onChange,
                                                   onSelect = () => {
                                                   },
                                                   onBlur,
                                                   labelKey,
                                                   options,
                                                   id,
                                                   innerRef,
                                                   placeholder,
                                                   autocomplete = false,
                                                   inputProps,
                                                   allowNew = false,
                                                   newSelectionPrefix = '',
                                                   positionFixed = false,
                                               }) => {
    const handleChange = selected => {
        onSelect(isMulti ? selected : selected[0]);
        onChange(name, isMulti ? selected : selected[0])
    };

    const handleInputChange = handleOnInputChange ? (text) => onChange(name, text) : undefined;


    const handleBlur = tunedHandleBlur(name, onBlur);

    const selectByProps = () => {
        if (!value) return [];
        if (Array.isArray(value) && value.length > 0) return value;
        if (!Array.isArray(value)) return [value];
        return [];
    };

    labelKey = labelKey ? {labelKey} : {};

    const config = {
        ...ConsusFormConfig.typeahead,
        placeholder: placeholder || ConsusFormConfig.typeahead.placeholder,
    };

    return (
        <Typeahead
            {...config}
            {...labelKey}
            className={className}
            id={'th' + (id || name)}
            clearButton={true}
            options={options}
            onInputChange={handleInputChange}
            onChange={handleChange}
            multiple={isMulti}
            onBlur={handleBlur}
            selected={selectByProps()}
            ref={innerRef}
            allowNew={allowNew}
            newSelectionPrefix={newSelectionPrefix}
            inputProps={{id: id || name, autoComplete: autocomplete ? 'on' : 'off', ...inputProps}}
            positionFixed={positionFixed}
        />

    )
});

ConsusFormTypeahead.propTypes = {
    options: PropTypes.array.isRequired,
    name: PropTypes.string,
    isMulti: PropTypes.bool,
    onChange: PropTypes.func,
    onBlur: PropTypes.func,
    labelKey: PropTypes.string,
    id: PropTypes.string,
    innerRef: PropTypes.any,
    autocomplete: PropTypes.bool,
    className: PropTypes.string
};