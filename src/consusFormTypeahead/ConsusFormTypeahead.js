import React from 'react';
import PropTypes from 'prop-types';
import {Typeahead} from 'react-bootstrap-typeahead'; // ES2015
import 'react-bootstrap-typeahead/css/Typeahead.css';

import {handleBlur as tunedHandleBlur} from "../handlers";

export const ConsusFormTypeahead = React.memo(({
                                                   name,
                                                   value,
                                                   isMulti = false,
                                                   onChange,
                                                   onBlur,
                                                   labelKey,
                                                   options,
                                                   id,
                                                   innerRef,
                                                   // className = "",
                                               }) => {
    const handleChange = selected => {
        onChange(name, isMulti ? selected : selected[0])
    };

    const handleBlur = tunedHandleBlur(name, onBlur);

    const selectByProps = () => {
        if (!value) return [];
        if (Array.isArray(value) && value.length > 0) return value;
        if (!Array.isArray(value)) return [value];
        return [];
    };

    labelKey = labelKey ? {labelKey} : {};

    return (
        <Typeahead
            //Config de bsTypeahead
            {...labelKey}
            clearButton={isMulti}
            options={options}
            onChange={handleChange}
            multiple={isMulti}
            onBlur={handleBlur}
            selected={selectByProps()}
            id={id ? id : name}
            ref={innerRef}
        />

    )
});

ConsusFormTypeahead.propTypes = {
    options: PropTypes.array.isRequired,
    name: PropTypes.string.isRequired,
    isMulti: PropTypes.bool,
    onChange: PropTypes.func,
    onBlur: PropTypes.func,
    labelKey: PropTypes.string,
    id: PropTypes.string,
    innerRef: PropTypes.any,
    // className: PropTypes.string
};