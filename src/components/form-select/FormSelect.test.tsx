import {FormSelect} from "./FormSelect";
import {render} from "../../../test/test.utils";

describe('<FormSelect />', () => {
    it('renders <FormSelect /> successfully', () => {
        const {getByTestId} = render(<FormSelect data-testid={'form-select'}/>)
        expect(getByTestId('form-select')).toBeInTheDocument();
    });
});
    