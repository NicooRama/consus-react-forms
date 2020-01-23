export const stopSubmitPropagation = (handleSubmit) => {
    return (e) => {
        e.stopPropagation();
        handleSubmit(e);
    };
};