import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter, useLocation } from 'react-router-dom';
import SalonHeader from './SalonHeader';

afterEach(cleanup);

describe('SalonHeader', () => {
  it('renders navigation and the linked brand', () => {
    render(<MemoryRouter><SalonHeader /></MemoryRouter>);
    expect(screen.getAllByText('About').length).toBeGreaterThan(0);
    expect(screen.getAllByText('About')[0].closest('a')).toHaveAttribute('href', '/about#about');
    expect(screen.getAllByText('Services').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Gallery').length).toBeGreaterThan(0);
    expect(screen.queryByText('Pricing')).not.toBeInTheDocument();
    expect(screen.queryByText('Contact Us')).not.toBeInTheDocument();
    expect(screen.getByText('HS')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Haymi Salon' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('banner')).toHaveStyle({ position: 'fixed' });
  });

  it('opens and closes the mobile menu', () => {
    render(<MemoryRouter><SalonHeader /></MemoryRouter>);
    const toggle = screen.getByLabelText('Toggle menu');
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    const menu = screen.getByRole('navigation', { name: 'Mobile navigation' });
    expect(menu).toBeInTheDocument();
    expect(within(menu).getByRole('link', { name: 'Gallery' }).compareDocumentPosition(
      within(menu).getByRole('button', { name: 'Book Now' }),
    ) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    fireEvent.click(within(menu).getByRole('button', { name: 'Close menu' }));
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('navigation', { name: 'Mobile navigation' })).not.toBeInTheDocument();
  });

  it('links Services to its dedicated page', () => {
    render(<MemoryRouter><SalonHeader /></MemoryRouter>);
    const serviceLinks = screen.getAllByText('Services').map((element) => element.closest('a'));
    expect(serviceLinks[0]).toHaveAttribute('href', '/services');
  });

  it('opens the contact section when Book Now is clicked', () => {
    const Location = () => {
      const location = useLocation();
      return <div>{`${location.pathname}${location.hash} ${location.state?.showContact}`}</div>;
    };

    render(<MemoryRouter initialEntries={['/services']}><SalonHeader /><Location /></MemoryRouter>);
    const button = screen.getByRole('button', { name: 'Book Now' });
    expect(button.querySelector('svg')).not.toBeInTheDocument();
    fireEvent.click(button);
    expect(screen.getByText('/#contacts true')).toBeInTheDocument();
  });

  it('opens booking and closes the mobile menu', () => {
    const Location = () => {
      const location = useLocation();
      return <div>{`${location.pathname}${location.hash} ${location.state?.showContact}`}</div>;
    };

    render(<MemoryRouter initialEntries={['/services']}><SalonHeader /><Location /></MemoryRouter>);
    fireEvent.click(screen.getByLabelText('Toggle menu'));
    const menu = screen.getByRole('navigation', { name: 'Mobile navigation' });
    const button = within(menu).getByRole('button', { name: 'Book Now' });
    expect(button.querySelector('svg')).not.toBeInTheDocument();
    fireEvent.click(button);
    expect(screen.getByText('/#contacts true')).toBeInTheDocument();
    expect(screen.queryByRole('navigation', { name: 'Mobile navigation' })).not.toBeInTheDocument();
  });
});
