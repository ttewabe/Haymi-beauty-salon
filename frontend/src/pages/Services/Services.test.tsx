import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import Services from './Services';

afterEach(cleanup);

describe('Services', () => {
  it('renders the services heading', () => {
    render(<MemoryRouter><Services /></MemoryRouter>);
    expect(screen.getByRole('heading', { name: 'What We Do' })).toHaveStyle({ fontSize: '1.875rem' });
  });
});
