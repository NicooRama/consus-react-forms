import {StrUtils} from "@consus/js-utils";

//estos 2 podrian ir a utils
export const decimalInputOnChange = (event) =>{
    let value = event.target.value;
    let lastCharacter = StrUtils.lastCaracter(value);
    if(lastCharacter==="."){
        lastCharacter = ",";
        value = StrUtils.removeLastChar(value)+",";
        event.target.value = value;
    }
    if((!StrUtils.isCharNumber(lastCharacter) && lastCharacter!==",") || StrUtils.count(value,",")>1){
        event.target.value = StrUtils.removeLastChar(value);
    }
};

export const capitalizeInputOnChange = (event) =>{
    event.target.value = StrUtils.firstCapitalize(event.target.value);
};

export const handleNumericChange = (setFieldValue) => {
    return (e) => {
        decimalInputOnChange(e);
        setFieldValue(e.target.name, e.target.value);
    }
};

export const handleCapitalizeChange = (setFieldValue) => {
    return (e) => {
        capitalizeInputOnChange(e);
        setFieldValue(e.target.name, e.target.value);
    }
};