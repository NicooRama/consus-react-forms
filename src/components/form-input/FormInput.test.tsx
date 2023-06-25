import styled from 'styled-components'
import {FormInput} from "./FormInput";
import {render} from "../../../test/test.utils";
describe('<FormInput />', () => {
    it('renders <FormInput /> successfully', () => {
        const {getByTestId} = render(<FormInput data-testid={'form-input'} name={'name'}/>)
        expect(getByTestId('form-input')).toBeInTheDocument();
    });
});
