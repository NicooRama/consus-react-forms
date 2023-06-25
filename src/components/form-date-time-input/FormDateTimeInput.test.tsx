import {FormDateTimeInput} from "./FormDateTimeInput";
import {render} from "../../../test/test.utils";

describe('<FormDateTimeInput />', () => {
    it('renders <FormDateTimeInput /> successfully', () => {
        const {getByTestId} = render(<FormDateTimeInput data-testid={'form-date-time-input'}/>)
        expect(getByTestId('form-date-time-input')).toBeInTheDocument();
    });
});
    