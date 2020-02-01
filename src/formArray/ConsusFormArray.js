import React from 'react';
import {FieldArray} from "formik";
import {Subtitle} from "@consus/react-iu/lib/index";
import PropTypes from 'prop-types';
import {consusFormArrayHandler} from "../handlers";

export const ConsusFormArray = ({
                                    name,
                                    values,
                                    showTitle = true,
                                    title,
                                    newValueConstructor,
                                    children,
                                }) => {
    const arrayHandler = consusFormArrayHandler(values, name, newValueConstructor);
    return (
        <FieldArray name={name}
                    render={arrayHelpers => {
                        return (
                            <div>
                                {showTitle && <Subtitle border bold spacing="b" size="xs"> {title} </Subtitle>}
                                <div>
                                    {
                                        values[name] && values[name].length > 0 && (
                                            values[name].map((value, index) => (
                                                    <div key={index} className={"no-gutters"}>
                                                        {React.cloneElement(children, {
                                                            value: value,
                                                            index: index,
                                                            name: name,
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