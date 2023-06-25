import {RecoverPasswordEmailPage} from "./RecoverPasswordEmailPage";
import {render} from "../../../test/test.utils";

describe('<RecoverPasswordEmailPage />', () => {
    it('renders <RecoverPasswordEmailPage /> successfully', () => {
        const {getByTestId} = render(<RecoverPasswordEmailPage data-testid={'recover-password-email-page'}/>)
        expect(getByTestId('recover-password-email-page')).toBeInTheDocument();
    });
});
    