import React from 'react';
import PropTypes from 'prop-types';

import {handleChange, handleBlur} from "../funcHandlers";

export const FormikHandlerWrapper = ({
                                         onChange,
                                         onBlur,
                                         children,
                                        ...props
                                     }) => {

    return (
        React.cloneElement(
            children,
            {
                ...props,
                handleChange: handleChange(name, onChange),
                handleBlur: handleBlur(name, onBlur)
            },
        )
    )
};

FormikHandlerWrapper.propTypes = {
    onChange: PropTypes.func.isRequired,
    onBlur: PropTypes.func.isRequired,
    name: PropTypes.string,
    id: PropTypes.string,
};