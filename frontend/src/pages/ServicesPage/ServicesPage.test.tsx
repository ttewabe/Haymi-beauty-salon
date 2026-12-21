import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import ServicesPage from './ServicesPage';

afterEach(cleanup);

describe('ServicesPage', () => {
  it('renders the services heading', () => {
    render(<MemoryRouter><ServicesPage /></MemoryRouter>);
    expect(screen.getByRole('heading', { name: 'What We Do' })).toHaveStyle({ fontSize: '1.75rem' });
  });

  it('renders a Book Now action', () => {
    render(<MemoryRouter><ServicesPage /></MemoryRouter>);
    const button = screen.getAllByRole('button', { name: 'Book Now' })[0];
    expect(button).toBeInTheDocument();
    fireEvent.click(button);
  });

  it('renders the service menu below the Book Now action', () => {
    render(<MemoryRouter><ServicesPage /></MemoryRouter>);
    const button = screen.getAllByRole('button', { name: 'Book Now' })[0];
    const menu = screen.getByText('Service menu');
    expect(button.compareDocumentPosition(menu) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it('renders services in a responsive grid without carousel controls', () => {
    render(<MemoryRouter><ServicesPage /></MemoryRouter>);
    expect(screen.queryByRole('button', { name: 'Scroll left' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Scroll right' })).not.toBeInTheDocument();
  });
});
