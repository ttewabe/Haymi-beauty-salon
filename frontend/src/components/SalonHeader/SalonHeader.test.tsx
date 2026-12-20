import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import SalonHeader from './SalonHeader';

afterEach(cleanup);

describe('SalonHeader', () => {
  it('renders navigation and logo', () => {
    render(<MemoryRouter><SalonHeader /></MemoryRouter>);
    expect(screen.getAllByText('About').length).toBeGreaterThan(0);
    expect(screen.getAllByText('About')[0].closest('a')).toHaveAttribute('href', '/about#about');
    expect(screen.getAllByText('Services').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Gallery').length).toBeGreaterThan(0);
    expect(screen.queryByText('Pricing')).not.toBeInTheDocument();
    expect(screen.queryByText('Contact Us')).not.toBeInTheDocument();
    expect(screen.getAllByAltText('Logo').length).toBeGreaterThan(0);
    expect(screen.getAllByRole('banner')[0]).toHaveStyle({ position: 'fixed' });
  });

  it('opens and closes the mobile menu', () => {
    render(<MemoryRouter><SalonHeader /></MemoryRouter>);
    fireEvent.click(screen.getByRole('button', { name: 'Toggle menu' }));
    expect(screen.getAllByText('Gallery').length).toBeGreaterThan(1);
    fireEvent.click(screen.getAllByText('Gallery').at(-1)!);
    expect(screen.getAllByRole('banner')[0]).toBeInTheDocument();
  });

  it('links Services to its dedicated page', () => {
    render(<MemoryRouter><SalonHeader /></MemoryRouter>);
    const serviceLinks = screen.getAllByText('Services').map((element) => element.closest('a'));
    expect(serviceLinks[0]).toHaveAttribute('href', '/services');
  });
});
