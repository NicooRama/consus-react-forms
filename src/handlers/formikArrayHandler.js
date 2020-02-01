import {ObjectUtils} from "@consus/js-utils";
import React from "react";
import {PlusButton} from "@consus/react-iu";

export const consusFormArrayHandler = (values, name, newItemConstructor = String) => {
    const pushItem = (arrayHelpers) => {
        return () => arrayHelpers.push(new newItemConstructor());
    };

    const addItem = (arrayHelpers, index) => {
        return () => {
            if(!values[name].some(value => ObjectUtils.isEmpty(value))) return arrayHelpers.insert(index+1, new newItemConstructor());
        }
    };

    const removeItem = (arrayHelpers, index) => {
        return () => arrayHelpers.remove(index);
    };

    const InitArrayButton = React.memo(({arrayHelpers}) => {
        return(
            <div>
                {
                    values[name] && values[name].length === 0 && (
                        <PlusButton className={"d-inline-block"} onClick={pushItem(arrayHelpers)}/>
                    )
                }
            </div>
        )
    });

    return { pushItem, addItem, removeItem, InitArrayButton }
};