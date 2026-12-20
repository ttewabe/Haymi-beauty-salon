import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import SalonPriceMenu from './SalonPriceMenu';

afterEach(cleanup);

describe('SalonPriceMenu', () => {
  it('renders the service menu', () => {
    render(<MemoryRouter><SalonPriceMenu /></MemoryRouter>);
    expect(screen.getByText('Service menu')).toHaveStyle({ textTransform: 'uppercase' });
  });
});
