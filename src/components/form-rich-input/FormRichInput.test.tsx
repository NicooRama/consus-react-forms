import {FormRichInput} from "./FormRichInput";
import {render} from "../../../test/test.utils";

describe('<FormRichInput />', () => {
    it('renders <FormRichInput /> successfully', () => {
        const {getByTestId} = render(<FormRichInput data-testid={'form-rich-input'}/>)
        expect(getByTestId('form-rich-input')).toBeInTheDocument();
    });
});
    