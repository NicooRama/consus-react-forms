import {PasswordForm} from "./PasswordForm";
import {render} from "../../../test/test.utils";

describe('<PasswordForm />', () => {
    it('renders <PasswordForm /> successfully', () => {
        const {getByTestId} = render(<PasswordForm data-testid={'password-form'}/>)
        expect(getByTestId('password-form')).toBeInTheDocument();
    });
});
    