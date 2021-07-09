import PropTypes from 'prop-types';
/** @jsx jsx */
import {jsx} from '@emotion/core';
import {CheckOptionsSelector} from "@consus/react-iu";
import {ConsusFormTooltip} from "../formTooltip/ConsusFormTooltip";

const styles = {};

export const ConsusFormCheckOptionSelector = ({options, name,
                                            initialSelected,
                                            values,
                                            label,
                                            display,
                                            id = name,
                                            tooltipPlacement = 'right-end',
                                            onChange,
                                            submitting,
                                            errors,
                                            touched,
                                            setFieldValue,
                                            className = ""}) => {
    onChange = onChange || ((selecteds) => {
        setFieldValue(name, selecteds)
    });

    return (<div css={styles} className={className}>
        <label id={id}>{label}</label>
        <ConsusFormTooltip name={name}
                           placement={tooltipPlacement}
                           target={id}
                           submitting={submitting}
                           errors={errors}
                           touched={touched}/>
        <CheckOptionsSelector options={options} initialSelected={initialSelected} display={display} onChange={onChange}/>
    </div>)
};

ConsusFormCheckOptionSelector.propTypes = {
    className: PropTypes.string,
};