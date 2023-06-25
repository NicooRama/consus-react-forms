import {FormTypeahead} from "./FormTypeahead";
import {render} from "../../../test/test.utils";

describe('<FormTypeahead />', () => {
    it('renders <FormTypeahead /> successfully', () => {
        const {getByTestId} = render(<FormTypeahead data-testid={'form-typeahead'}/>)
        expect(getByTestId('form-typeahead')).toBeInTheDocument();
    });
});
    