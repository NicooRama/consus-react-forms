import {configure, addDecorator} from '@storybook/react';
import {withA11y} from '@storybook/addon-a11y';
import {addParameters} from '@storybook/react';
import {INITIAL_VIEWPORTS} from '@storybook/addon-viewport';
import './storybook.css'
import {ConsusFormGlobals} from "../src/global";

addDecorator(withA11y);
addDecorator(storyFn => <div>
    <ConsusFormGlobals/>
    {storyFn()}
</div>);

addParameters({
    viewport: {
        viewports: {
            ...INITIAL_VIEWPORTS,
        },
    },
});

configure(require.context('../src', true, /\.stories\.js$/), module);
