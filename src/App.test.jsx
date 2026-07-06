import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

describe('Scholr app', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders the authentication experience', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /scholr/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /send otp/i })).toBeInTheDocument();
  });

  it('persists the user profile after completing the auth flow', () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: 'student@example.com' } });
    fireEvent.click(screen.getByRole('button', { name: /send otp/i }));
    fireEvent.change(screen.getByLabelText(/enter otp/i), { target: { value: '1234' } });
    fireEvent.click(screen.getByRole('button', { name: /verify otp/i }));
    fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'Asha' } });
    fireEvent.change(screen.getByLabelText(/branch/i), { target: { value: 'CSE' } });
    fireEvent.change(screen.getByLabelText(/semester/i), { target: { value: '4th' } });
    fireEvent.change(screen.getByLabelText(/interests/i), { target: { value: 'AI' } });
    fireEvent.click(screen.getByRole('button', { name: /continue to scholr/i }));

    expect(JSON.parse(localStorage.getItem('scholr-user')).name).toBe('Asha');
  });
});
