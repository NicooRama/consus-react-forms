import PropTypes from 'prop-types';
import React from 'react';
import {Col, Row} from "reactstrap";
import {FastField} from "formik";
import {ObjectUtils} from "@consus/js-utils";
import {MinusButton, PlusButton} from "@consus/react-iu/lib/index";
import {ConsusFormField} from "..";

export const FieldRowForm = ({
                                 index,
                                 values,
                                 showNumber = true,
                                 name,
                                 propertyName,
                                 touched,
                                 errors,
                                 isSubmitting,
                                 component = 'input',
                                 componentProps = {},
                                 disabled,
                                 size = 'lg',
                                 onPlusClick,
                                 onMinusClick
                             }) => {
    let normalizedName = `${name}.${index}`;
    let normalizedId = `${name}${index}`;
    if(propertyName) {
        normalizedName += `.${propertyName}`;
        normalizedId += propertyName.replace(/\./g, '');
    }
    normalizedId = normalizedId.replace(/\./g, '');

    const normalizedDisabled = () => disabled ? disabled(ObjectUtils.normalizeAccessor(values, normalizedName)) : false;

    return (
        <Row>
            {showNumber && <label className={"mb-0 ml-md-3 ml-sm-3 ml-lg-3"}>{index + 1}</label>}
            <Col>
                <ConsusFormField name={normalizedName}
                                 id={normalizedId}
                                 touched={touched}
                                 errors={errors} submitting={isSubmitting}>
                    <FastField className={size === 'sm' ? 'form-control-sm' : ''} component={component} disabled={normalizedDisabled()} {...componentProps}/>
                </ConsusFormField>
            </Col>
            <div className={"minusPlusPanel mr-md-3 mr-sm-3 mr-lg-3"}>
                <MinusButton className={`d-inline-block mr-1 ${size === 'sm' ? 'btn-sm' : ''}`}
                             onClick={onMinusClick}/>
                <PlusButton className={`d-inline-block ${size === 'sm' ? 'btn-sm' : ''}`}
                            onClick={onPlusClick}/>
            </div>
        </Row>
    )
};

FieldRowForm.propTypes = {
    component: PropTypes.oneOf(['input', 'select', 'textarea']),
    componentProps: PropTypes.object,
    touched: PropTypes.object.isRequired,
    errors: PropTypes.object.isRequired,
    isSubmitting: PropTypes.bool.isRequired,
};

FieldRowForm.defaultProps = {};