import {FormControlWrapper} from "./FormControlWrapper";
import {render} from "../../../test/test.utils";

describe('<FormControlWrapper />', () => {
    it('renders <FormControlWrapper /> successfully', () => {
        const {getByTestId} = render(<FormControlWrapper data-testid={'form-control-wrapper'}/>)
        expect(getByTestId('form-control-wrapper')).toBeInTheDocument();
    });
});
    