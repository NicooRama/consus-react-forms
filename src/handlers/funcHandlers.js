export const handleChange = (name, onChange) => (
    (value) => onChange(name, value) 
);

export const handleBlur = (name, onBlur) => (
    () => onBlur(name, true)
);