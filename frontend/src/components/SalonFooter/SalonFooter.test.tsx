import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import SalonFooter from './SalonFooter';

afterEach(cleanup);

describe('SalonFooter', () => {
  it('renders the salon brand, navigation, contact details, and social links', () => {
    render(<MemoryRouter><SalonFooter /></MemoryRouter>);

    expect(screen.getByRole('link', { name: /Haymi Salon/ })).toHaveAttribute('href', '/');
    const navigation = screen.getByRole('navigation', { name: 'Footer navigation' });
    expect(within(navigation).getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
    expect(within(navigation).getByRole('link', { name: 'About' })).toHaveAttribute('href', '/about#about');
    expect(within(navigation).getByRole('link', { name: 'Services' })).toHaveAttribute('href', '/services');
    expect(within(navigation).getByRole('link', { name: 'Gallery' })).toHaveAttribute('href', '/gallery');
    expect(screen.getByText('Lavon, Texas, USA')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '+1 (945) 426-0210' })).toHaveAttribute('href', 'tel:+19454260210');
    expect(screen.getByRole('link', { name: 'info@haymi.com' })).toHaveAttribute('href', 'mailto:info@haymi.com');
    for (const name of ['Facebook', 'Instagram', 'Telegram', 'TikTok']) {
      expect(screen.getByRole('link', { name })).toHaveAttribute('href');
    }
  });
});
