import {screen, waitFor} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { signUpIcon } from "../auth.icons";
import {renderWithTheme} from "../../../utils/test.utils";
import {EmailForm, emailFormDefaultMessages} from "./EmailForm";

describe('<EmailForm />', () => {
    it('renders <EmailForm /> successfully', () => {
        renderWithTheme(<EmailForm onSubmit={jest.fn()}
                                   messages={{
                                       ...emailFormDefaultMessages,
                                       button: 'Guardar',
                                       title: 'Email'
                                   }}
                                   icon={signUpIcon}/>);
    })

    it('submits EmailForm successfully', async () => {
        const onSubmit = jest.fn();
        renderWithTheme(<EmailForm onSubmit={onSubmit}
                                   icon={signUpIcon}
                                   messages={{
                                       ...emailFormDefaultMessages,
                                       button: 'Guardar',
                                       title: 'Email'
                                   }}
        />)
        userEvent.type(screen.getByRole('textbox'), 'foo@bar.com');
        userEvent.click(screen.getByRole('button'));

        await waitFor(() => expect(onSubmit).toHaveBeenCalledWith({username: 'foo@bar.com'}));
    })

    it('not submits EmailForm because user doesn\'t complete the field', async () => {
        const onSubmit = jest.fn();
        renderWithTheme(<EmailForm onSubmit={onSubmit}
                                   icon={signUpIcon}
                                   messages={{
                                       ...emailFormDefaultMessages,
                                       button: 'Guardar',
                                       title: 'Email'
                                   }}
        />)
        userEvent.click(screen.getByRole('button'));
        await waitFor( () => {
            expect(screen.getByText(/Ingrese una dirección de correo electrónico/i)).toBeInTheDocument();
            expect(onSubmit).not.toBeCalled();
        })
    })
})
