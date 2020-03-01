export const formTitle = (titleForNew, isEditing, entity, display = 'name') => (
    !isEditing ? titleForNew : (entity ? entity[display] : '...')
);

export const stopSubmitPropagation = (handleSubmit) => {
    return (e) => {
        e.stopPropagation();
        handleSubmit(e);
    };
};

export const keyboardSliceFix = ()=>{
    if(/Android [0-9]/.test(navigator.appVersion)) {
        window.addEventListener("resize", function() {
            if(document.activeElement.tagName==="INPUT" ||
                document.activeElement.tagName==="TEXTAREA" ||
                document.activeElement.tagName==="SELECT") {
                window.setTimeout(function() {
                    document.activeElement.scrollIntoViewIfNeeded();
                },0);
            }
        })
    }
};