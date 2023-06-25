import {EmailForm} from "./EmailForm";
import {render} from "../../../test/test.utils";

describe('<EmailForm />', () => {
    it('renders <EmailForm /> successfully', () => {
        const {getByTestId} = render(<EmailForm data-testid={'email-form'}/>)
        expect(getByTestId('email-form')).toBeInTheDocument();
    });
});
    