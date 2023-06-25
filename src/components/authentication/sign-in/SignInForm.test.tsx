import {SignInForm} from "./SignInForm";
import {render} from "../../../test/test.utils";

describe('<SignInForm />', () => {
    it('renders <SignInForm /> successfully', () => {
        const {getByTestId} = render(<SignInForm data-testid={'sign-in-form'}/>)
        expect(getByTestId('sign-in-form')).toBeInTheDocument();
    });
});
    