import React from 'react';
import PropTypes from 'prop-types';
import {ConsusFormTooltip} from "../formTooltip/ConsusFormTooltip";
import {TagList} from "@consus/react-iu";
/** @jsx jsx */
import {jsx} from '@emotion/core'


const styles = {
    label: {
        marginRight: '0.5rem',
        display: 'block',
        width: 'fit-content'
    }
};

export const ConsusFormClickOptions = React.memo(({
                                                      className = '',
                                                      name,
                                                      label,
                                                      display,
                                                      id = name,
                                                      tooltipPlacement = 'right-end',
                                                      onChange,
                                                      submitting,
                                                      errors,
                                                      touched,
                                                      options,
                                                      setFieldValue,
                                                      selected,
                                                  }) => {
    // onChange = onChange ? onChange
    //     : (choosedOption) => setFieldValue(name, choosedOption);

    //Si no funciona, descomentar lo de arriba
    onChange = onChange || ((choosedOption) => setFieldValue(name, choosedOption));

    return (
        <div css={styles} className={className}>
            <label id={id}>{label}</label>
            <ConsusFormTooltip name={name}
                               placement={tooltipPlacement}
                               target={id}
                               submitting={submitting}
                               errors={errors}
                               touched={touched}/>
            <TagList items={options} onChange={onChange} display={display} selected={selected}/>
        </div>
    )
});

ConsusFormClickOptions.propTypes = {
    name: PropTypes.string.isRequired,
    display: PropTypes.oneOfType([PropTypes.string, PropTypes.func]),
    id: PropTypes.string,
    tooltipPlacement: PropTypes.string,
    onChange: PropTypes.func,
    setFieldValue: PropTypes.func,
    errors: PropTypes.object,
    touched: PropTypes.object,
    options: PropTypes.array,
    selected: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
    className: PropTypes.string,
};