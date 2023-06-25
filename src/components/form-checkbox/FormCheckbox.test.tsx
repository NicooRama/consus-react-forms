import {FormCheckbox} from "./FormCheckbox";
import {render} from "../../../test/test.utils";

describe('<FormCheckbox />', () => {
    it('renders <FormCheckbox /> successfully', () => {
        const {getByTestId} = render(<FormCheckbox data-testid={'form-checkbox'}/>)
        expect(getByTestId('form-checkbox')).toBeInTheDocument();
    });
});
    