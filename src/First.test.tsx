import First from './First'
import { render, screen } from '@testing-library/react';

describe('First Component', () => {
    it('renders the component', () => {
        render(<First />);
        const headingElement = screen.getByText(/Hello world!/i);
        expect(headingElement).toBeInTheDocument();
    }
    );
});