import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import HomePage from './HomePage';

afterEach(cleanup);

describe('HomePage', () => {
  it('renders the home page', () => {
    const { container } = render(<MemoryRouter><HomePage /></MemoryRouter>);
    expect(container.firstChild).toBeInTheDocument();
    expect(container.firstChild).toHaveStyle({ display: 'block' });
  });

  it('hides the contact section until a Book Now action opens it', () => {
    render(
      <MemoryRouter initialEntries={[{ pathname: '/', hash: '' }]}>
        <HomePage />
      </MemoryRouter>,
    );

    expect(screen.queryByRole('heading', { name: 'CONTACT US' })).not.toBeInTheDocument();

    cleanup();

    render(
      <MemoryRouter initialEntries={[{ pathname: '/', hash: '#contacts', state: { showContact: true } }]}>
        <HomePage />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: 'CONTACT US' })).toBeInTheDocument();
  });

  it('shows pricing before customer reviews', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <HomePage />
      </MemoryRouter>,
    );

    const pricing = screen.getByText('Service menu');
    const reviews = screen.getByText('Customer Reviews');
    expect(pricing.compareDocumentPosition(reviews) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });
});
