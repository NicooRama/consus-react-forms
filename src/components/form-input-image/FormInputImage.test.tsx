import {FormInputImage} from "./FormInputImage";
import {render} from "../../../test/test.utils";

describe('<FormInputImage />', () => {
    it('renders <FormInputImage /> successfully', () => {
        const {getByTestId} = render(<FormInputImage data-testid={'form-input-image'}/>)
        expect(getByTestId('form-input-image')).toBeInTheDocument();
    });
});
    