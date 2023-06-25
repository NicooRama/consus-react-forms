import {ActivateAccountEmailPage} from "./ActivateAccountEmailPage";
import {render} from "../../../test/test.utils";

describe('<ActivateAccountEmailPage />', () => {
    it('renders <ActivateAccountEmailPage /> successfully', () => {
        const {getByTestId} = render(<ActivateAccountEmailPage data-testid={'activate-account-email-page'}/>)
        expect(getByTestId('activate-account-email-page')).toBeInTheDocument();
    });
});
    