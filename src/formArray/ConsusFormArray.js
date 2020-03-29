import React from 'react';
import {FieldArray} from "formik";
import {Subtitle} from "@consus/react-iu/lib/index";
import PropTypes from 'prop-types';
import {consusFormArrayHandler} from "../handlers";
import {ObjectUtils} from "@consus/js-utils";

export const ConsusFormArray = ({
                                    name,
                                    values,
                                    showTitle = true,
                                    title,
                                    newValueConstructor,
                                    children,
                                    size='lg'
                                }) => {
    const arrayValue = ObjectUtils.normalizeAccessor(values,name);
    const arrayHandler = consusFormArrayHandler(arrayValue, newValueConstructor, size==='sm' ? 'btn-sm': '');
    return (
        <FieldArray name={name}
                    render={arrayHelpers => {
                        return (
                            <div>
                                {showTitle && <Subtitle border bold spacing="b" size="xs"> {title} </Subtitle>}
                                <div>
                                    {
                                        arrayValue && arrayValue.length > 0 && (
                                            arrayValue.map((value, index) => (
                                                    <div key={index} className={"no-gutters"}>
                                                        {React.cloneElement(children, {
                                                            value,
                                                            index,
                                                            name,
                                                            size,
                                                            onPlusClick: arrayHandler.addItem(arrayHelpers, index),
                                                            onMinusClick: arrayHandler.removeItem(arrayHelpers, index)
                                                        })}
                                                    </div>
                                                )
                                            )
                                        )
                                    }
                                    <arrayHandler.InitArrayButton arrayHelpers={arrayHelpers}/>
                                </div>
                            </div>
                        )
                    }
                    }
        />
    )
};

ConsusFormArray.propTypes = {
    name: PropTypes.string.isRequired,
    values: PropTypes.object.isRequired,
    showTitle: PropTypes.bool,
    title: PropTypes.string,
    newValueConstructor: PropTypes.func,
    children: PropTypes.node.isRequired,
};