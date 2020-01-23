import {Tooltip} from "reactstrap";
import React from 'react';
import PropTypes from 'prop-types';
import {ObjectUtils} from "@consus/js-utils";
import {classes} from "../config";
import {ConsusFormTooltip} from "../consusFormTooltip/ConsusFormTooltip";

/**FIXME: OPTIMIZAR ESTE COMPONENTE**/
export const ConsusFormField = React.memo(props => {
    const {
        errors,
        touched,
        submitting,
        label,
        name,
        children,
        className,
        labelClassName,
        tooltipPlacement,
        id = name,
    } = props;
    /**Clona el objeto agregandole un className, name y id**/
    function decorate(child) {
        const decorateClass = classes.field;
        const className = child.props.className != null ? `${decorateClass} ${child.props.className}` : decorateClass;
        return {className, name, id}
    }

    const childrenWithProps = React.Children.map(children,
        (child, index) => index === 0 ? React.cloneElement(child, decorate(child)) : child
    );

    return (
        <div className={`${classes.group} ${className}`}>
            {label && <label className={labelClassName}> {label} </label>}
            {childrenWithProps}
            <ConsusFormTooltip placement={tooltipPlacement}
                               errors={errors}
                               touched={touched}
                               submitting={submitting}
                               name={name}
                               target={id}/>

        </div>
    )
});

//TODO: cambiar los any
ConsusFormField.propTypes = {
    label: PropTypes.node,
    name: PropTypes.string.isRequired,
    className: PropTypes.string,
    labelClassName: PropTypes.string,
    tooltipPlacement: PropTypes.string,
    submitting: PropTypes.bool.isRequired,
    errors: PropTypes.any.isRequired,
    touched: PropTypes.any.isRequired,
};

ConsusFormField.defaultProps = {
    tooltipPlacement: "bottom-end",
    className: "",
    labelClassName: "",
};