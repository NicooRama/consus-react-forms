import {FormTextArea} from "./FormTextArea";
import {render} from "../../../test/test.utils";

describe('<FormTextArea />', () => {
    it('renders <FormTextArea /> successfully', () => {
        const {getByTestId} = render(<FormTextArea data-testid={'form-text-area'}/>)
        expect(getByTestId('form-text-area')).toBeInTheDocument();
    });
});
    