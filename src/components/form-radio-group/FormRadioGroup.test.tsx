import {FormRadioGroup} from "./FormRadioGroup";
import {render} from "../../../test/test.utils";

describe('<FormRadioGroup />', () => {
    it('renders <FormRadioGroup /> successfully', () => {
        const {getByTestId} = render(<FormRadioGroup data-testid={'form-radio-group'}/>)
        expect(getByTestId('form-radio-group')).toBeInTheDocument();
    });
});
    