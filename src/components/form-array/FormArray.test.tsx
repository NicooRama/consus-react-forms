import {FormArray} from "./FormArray";
import {render} from "../../../test/test.utils";

describe('<FormArray />', () => {
    it('renders <FormArray /> successfully', () => {
        const {getByTestId} = render(<FormArray data-testid={'form-array'}/>)
        expect(getByTestId('form-array')).toBeInTheDocument();
    });
});
    