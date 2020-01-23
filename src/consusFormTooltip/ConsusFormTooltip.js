import React from 'react';
import PropTypes from 'prop-types';
import {Tooltip} from "reactstrap";
import {classes} from "../config";
import {ObjectUtils} from "@consus/js-utils";

export const ConsusFormTooltip = React.memo(({
                                      errors,
                                      touched,
                                      submitting,
                                      placement,
                                      name,
                                      id
                                  }) => {
    const normalizeAccessor = (errorsTouched) => ObjectUtils.normalizeAccessor(errorsTouched, name);
    const isOpen = (normalizeAccessor(touched) || submitting) && normalizeAccessor(errors) != null;

    return (
        <Tooltip
            className={classes.tooltip}
            placement={placement}
            isOpen={isOpen}
            target={id}>
            {normalizeAccessor(errors)}
        </Tooltip>
    )
});

ConsusFormTooltip.propTypes = {};