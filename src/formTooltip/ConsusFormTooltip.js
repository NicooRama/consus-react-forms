import React from 'react';
import PropTypes from 'prop-types';
import {Tooltip} from "reactstrap";
import {classes} from "../config";
import {ObjectUtils} from "@consus/js-utils";

export const ConsusFormTooltip = React.memo(({
    className = '',
                                      errors,
                                      touched,
                                      submitting,
                                      placement = "bottom-end",
                                      name,
                                      target
                                  }) => {
    //se usa por si un valor de errors/touched esta dentro de un objeto
    const normalizeAccessor = (errorsTouched) => ObjectUtils.normalizeAccessor(errorsTouched, name);
    const isOpen = (normalizeAccessor(touched) || submitting) && normalizeAccessor(errors) != null;

    return (
        <Tooltip
            className={`${classes.tooltip} ${className}`}
            placement={placement}
            isOpen={isOpen}
            target={target}>
            {normalizeAccessor(errors)}
        </Tooltip>
    )
});

ConsusFormTooltip.propTypes = {
    className: PropTypes.string,
    name: PropTypes.string.isRequired,
    submitting: PropTypes.bool.isRequired,
    errors: PropTypes.any.isRequired,
    touched: PropTypes.any.isRequired,
    placement: PropTypes.string,
};