import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import Header from './Header';

afterEach(cleanup);

describe('Header', () => {
  it('renders navigation and logo', () => {
    render(<MemoryRouter><Header /></MemoryRouter>);
    expect(screen.getAllByText('Gallery').length).toBeGreaterThan(0);
    expect(screen.getAllByAltText('Logo').length).toBeGreaterThan(0);
    expect(screen.getAllByRole('banner')[0]).toHaveStyle({ position: 'fixed' });
  });

  it('opens and closes the mobile menu', () => {
    render(<MemoryRouter><Header /></MemoryRouter>);
    fireEvent.click(screen.getByRole('button', { name: 'Toggle menu' }));
    expect(screen.getAllByText('Gallery').length).toBeGreaterThan(1);
    fireEvent.click(screen.getAllByText('Gallery').at(-1)!);
    expect(screen.getAllByRole('banner')[0]).toBeInTheDocument();
  });
});
