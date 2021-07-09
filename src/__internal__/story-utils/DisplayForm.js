import React from 'react';

export const DisplayForm = ({values}) => {
    return <div>
        {
            JSON.stringify(values)
        }
    </div>;
};