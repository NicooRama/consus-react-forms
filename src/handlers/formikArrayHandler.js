import {ObjectUtils} from "@consus/js-utils";
import React from "react";
import {PlusButton} from "@consus/react-iu";

export const consusFormArrayHandler = (arrayValue, newItemConstructor = String, buttonClassName = '') => {
    const pushItem = (arrayHelpers) => {
        return () => arrayHelpers.push(new newItemConstructor());
    };

    const addItem = (arrayHelpers, index) => {
        return () => {
            if(!arrayValue.some(value => ObjectUtils.isEmpty(value))) return arrayHelpers.insert(index+1, new newItemConstructor());
        }
    };

    const removeItem = (arrayHelpers, index) => {
        return () => arrayHelpers.remove(index);
    };

    const InitArrayButton = React.memo(({arrayHelpers}) => {
        return(
            <div>
                {
                    arrayValue && arrayValue.length === 0 && (
                        <PlusButton className={`d-inline-block ${buttonClassName}`} onClick={pushItem(arrayHelpers)}/>
                    )
                }
            </div>
        )
    });

    return { pushItem, addItem, removeItem, InitArrayButton }
};