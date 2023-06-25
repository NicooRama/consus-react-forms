import {FormCheckOptionSelector} from "./FormCheckOptionSelector";
import {render} from "../../../test/test.utils";

describe('<FormCheckOptionSelector />', () => {
    it('renders <FormCheckOptionSelector /> successfully', () => {
        const {getByTestId} = render(<FormCheckOptionSelector data-testid={'form-check-option-selector'}/>)
        expect(getByTestId('form-check-option-selector')).toBeInTheDocument();
    });
});
    