export const formGlobals = {
    form: {
        "&.form-inline": {
            "label, input, select": {
                marginRight: "0.3rem"
            }
        },
        ".form-group.arrayInlineSelect": {
            alignItems: "self-start",
            display: "flex"
        },
        ".form-group.arrayInlineSelect > div": {
            display: "inline-block",
            width: "calc(100% - 50px - 50px)",
            marginRight: "1rem"
        },
        ".form-group": {
            label: {
                display: 'flex',
            }
        }
    },
    ".bsTypeahead": {
        ".form-control.rbt-input": {
            minHeight: "38px"
        },
        '.form-control input:not([style*="width: 3px"])': {
            width: "inherit !important",
            marginBottom: "0"
        }
    },
    ".compressed-form-group": {
        marginBottom: "0.5rem",
        label: {
            marginBottom: "0.25rem"
        }
    },
    ".minusPlusPanel": {
        margin: "0 auto 1rem",
        alignSelf: "flex-end"
    }
};