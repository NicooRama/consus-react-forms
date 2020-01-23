import {Tooltip} from "reactstrap";
import React from 'react';
import PropTypes from 'prop-types';
import {ObjectUtils} from "@consus/js-utils";
import {classes} from "../config";

/**FIXME: OPTIMIZAR ESTE COMPONENTE**/
export const ConsusFormField = React.memo(props => {
    const {
        errors,
        touched,
        submitting,
        label,
        labelContent,
        name,
        children,
        className,
        labelClassName,
        tooltipPlacement,
        fixTooltip= false,
        id = name
    } = props;


    /**Clona el objeto agregandole un className, name y id**/
    function decorate(child){
        const decorateClass = classes.field;
        const className = child.props.className!=null ? `${decorateClass} ${child.props.className}`:decorateClass;
        console.log("Name:",name);
        return {className, name, id}
    }

    const childrenWithProps = React.Children.map(children,
        (child, index) => index === 0 ? React.cloneElement(child, decorate(child)) : child
    );

    //se usa por si un valor de errors/touched esta dentro de un objeto
    const normalizeAccessor = (errorsTouched) => ObjectUtils.normalizeAccessor(errorsTouched, name);

    const isOpen = (normalizeAccessor(touched) || submitting) && normalizeAccessor(errors) != null;

    //FIXME: lo del fixTooltip esta re villero, es solo para que no rompan los Typeahead
    return (
        <div className={`${classes.group} ${className}`}>
        {(label || labelContent) && <label className={labelClassName}>
        {label}
    {labelContent}
</label>}
    {fixTooltip && <div id={id}/>}
        {childrenWithProps}
    <Tooltip className={`${classes.tooltip} ${fixTooltip && classes.fixedTooltip}`}
        placement={tooltipPlacement}
        isOpen={isOpen}
        target={id}>
            {normalizeAccessor(errors)}
            </Tooltip>
            </div>
    )
});

//TODO: cambiar los any
ConsusFormField.propTypes = {
    label: PropTypes.string,
    labelContent: PropTypes.node,
    name: PropTypes.string.isRequired,
    className: PropTypes.string,
    labelClassName: PropTypes.string,
    tooltipPlacement: PropTypes.string,
    submitting: PropTypes.bool.isRequired,
    errors: PropTypes.any.isRequired,
    touched: PropTypes.any.isRequired,
};

ConsusFormField.defaultProps = {
    tooltipPlacement : "bottom-end",
    className : "",
    labelClassName : "",
};
