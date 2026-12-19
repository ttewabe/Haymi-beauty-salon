import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import BelowHero from './BelowHero';

afterEach(cleanup);

describe('BelowHero', () => {
  it('renders the call to action', () => {
    render(<MemoryRouter><BelowHero /></MemoryRouter>);
    expect(screen.getByRole('button', { name: 'Book Now' })).toHaveStyle({
      background: '#d97706',
    });
  });
});
