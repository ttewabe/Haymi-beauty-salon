import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import Pricing from './Pricing';

afterEach(cleanup);

describe('Pricing', () => {
  it('renders the service menu', () => {
    render(<MemoryRouter><Pricing /></MemoryRouter>);
    expect(screen.getByText('Service menu')).toHaveStyle({ textTransform: 'uppercase' });
  });
});
