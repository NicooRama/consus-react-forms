import {FormArrayRow} from "./FormArrayRow";
import {render} from "../../../test/test.utils";

describe('<FormArrayRow />', () => {
    it('renders <FormArrayRow /> successfully', () => {
        const {getByTestId} = render(<FormArrayRow data-testid={'form-array-row'}/>)
        expect(getByTestId('form-array-row')).toBeInTheDocument();
    });
});
    