import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import AppointmentRequestForm from './AppointmentRequestForm';

afterEach(cleanup);

describe('AppointmentRequestForm', () => {
  it('renders the contact form', () => {
    render(<AppointmentRequestForm />);
    const heading = screen.getByRole('heading', { name: 'CONTACT US' });
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveStyle({ fontSize: '2.25rem' });
    expect(document.head.textContent).toContain(':hover');
    expect(document.head.textContent).toContain(':focus');
    expect(document.head.textContent).toContain('@media (min-width: 768px)');
  });

  it('enables submit only when required fields are complete', () => {
    render(<AppointmentRequestForm />);
    const submit = screen.getByRole('button', { name: 'Submit' });
    expect(submit).toBeDisabled();
    fireEvent.change(screen.getByPlaceholderText('Name'), { target: { value: 'Ada' } });
    fireEvent.change(screen.getByPlaceholderText('Email Address'), { target: { value: 'ada@example.com' } });
    fireEvent.change(screen.getByPlaceholderText('Phone Number'), { target: { value: '555' } });
    fireEvent.change(screen.getByLabelText("Services You'd Like To Book"), { target: { value: 'service1' } });
    fireEvent.change(screen.getByLabelText('Preferred Appointment Date'), { target: { value: '2026-12-20' } });
    fireEvent.change(screen.getByPlaceholderText('HH'), { target: { value: '10' } });
    fireEvent.change(screen.getByPlaceholderText('MM'), { target: { value: '30' } });
    expect(submit).toBeEnabled();
    expect(submit).toHaveStyle({ background: '#e0b973' });
  });
});
