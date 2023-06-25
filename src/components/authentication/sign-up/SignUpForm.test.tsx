import {SignUpForm} from "./SignUpForm";
import {render} from "../../../test/test.utils";

describe('<SignUpForm />', () => {
    it('renders <SignUpForm /> successfully', () => {
        const {getByTestId} = render(<SignUpForm data-testid={'sign-up-form'}/>)
        expect(getByTestId('sign-up-form')).toBeInTheDocument();
    });
});
    