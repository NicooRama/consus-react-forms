import {FormInputFile} from "./FormInputFile";
import {render} from "../../../test/test.utils";

describe('<FormInputFile />', () => {
    it('renders <FormInputFile /> successfully', () => {
        const {getByTestId} = render(<FormInputFile data-testid={'form-input-file'}/>)
        expect(getByTestId('form-input-file')).toBeInTheDocument();
    });
});
    