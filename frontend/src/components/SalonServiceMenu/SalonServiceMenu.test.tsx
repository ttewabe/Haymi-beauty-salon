import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import SalonServiceMenu from './SalonServiceMenu';

afterEach(cleanup);

describe('SalonServiceMenu', () => {
  it('renders the service menu', () => {
    render(<MemoryRouter><SalonServiceMenu /></MemoryRouter>);
    expect(screen.getByText('Service menu')).toHaveStyle({ textTransform: 'uppercase' });
  });
});
