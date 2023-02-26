import * as Yup from "yup";
export declare const StandardValidations: {
    nameSpace: (required?: boolean, mensaje?: string) => Yup.StringSchema<string | undefined, import("yup/lib/types").AnyObject, string | undefined>;
    number: (max?: number, required?: boolean, requiredMsg?: string) => Yup.NumberSchema<number | undefined, import("yup/lib/types").AnyObject, number | undefined>;
    objectRequired: (msg?: string) => import("yup/lib/object").RequiredObjectSchema<import("yup/lib/object").ObjectShape, import("yup/lib/object").AnyObject, import("yup/lib/object").TypeOfShape<import("yup/lib/object").ObjectShape> | null>;
    date: (msg?: string) => import("yup/lib/date").RequiredDateSchema<Date | undefined, import("yup/lib/types").AnyObject>;
    string: (msg: string) => import("yup/lib/string").RequiredStringSchema<string | undefined, import("yup/lib/types").AnyObject>;
    mail: (msg?: string, formatErrorMsg?: string) => import("yup/lib/string").RequiredStringSchema<string | undefined, import("yup/lib/types").AnyObject>;
    password: (msg?: string) => import("yup/lib/string").RequiredStringSchema<string | null | undefined, import("yup/lib/types").AnyObject>;
    confirmPassword: (ref?: string) => any;
};
