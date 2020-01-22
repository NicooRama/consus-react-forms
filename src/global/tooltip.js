import {colors} from '../config';

export const tooltipGlobals = {
    ".bs-tooltip-bottom .arrow::before": {
        left: 3
    },
    ".form-tooltip": {
        //reactstrap 8
        "div[x-placement*='bottom']": {
            ".arrow::before":{
                borderBottomColor: colors.tooltip,
                left: 3,
            }
        },
        "div[x-placement*='top']": {
            ".arrow::before":{
                borderTopColor: colors.tooltip,
                left: 3,
            }
        },
        "div[x-placement*='right']": {
            ".arrow::before":{
                borderRightColor: colors.tooltip,
            }
        },
        "div[x-placement*='left']": {
            ".arrow::before":{
                borderLeftColor: colors.tooltip,
            }
        },
        //reactstrap 7
        "&.bs-tooltip-bottom .arrow::before": {
            borderBottomColor: colors.tooltip,
        },
        "&.bs-tooltip-top .arrow::before": {
            borderTopColor: colors.tooltip
        },
        "&.bs-tooltip-right .arrow::before": {
            borderRightColor: colors.tooltip
        },
        "&.bs-tooltip-left .arrow::before": {
            borderLeftColor: colors.tooltip
        },

        //reactrap 7-8
        ".tooltip-inner": {
            backgroundColor: colors.tooltip
        }
    },
    ".fixed-form-tooltip": {
        marginTop: 38
    }
};