export declare const routerDecorator: (Story: any) => import("@emotion/react/jsx-runtime").JSX.Element;
export declare const parseArgs: (args: any) => any;
export declare const makeControlForRender: (item: any, key: string) => {
    options: string[];
    defaultValue: string;
    control: {
        type: string;
    };
};
export declare const makeControlForObjectArray: (items: any[], key: string, type?: string, defaultValue?: any) => {
    options: number[];
    mapping: any[];
    control: {
        type: string;
        labels: any;
    };
    defaultValue: any;
};
export declare const styledComponentDecorator: (Story: any) => import("@emotion/react/jsx-runtime").JSX.Element;
export declare const FormikDecorator: ({ schema, extraValues, showButton, }?: {
    schema?: any;
    extraValues?: any;
    showButton?: boolean | undefined;
}) => (Story: any) => import("@emotion/react/jsx-runtime").JSX.Element;
