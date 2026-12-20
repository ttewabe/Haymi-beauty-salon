import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import AboutSections from './AboutSections';

afterEach(cleanup);

describe('AboutSections', () => {
  it('renders both About sections', () => {
    render(<MemoryRouter><AboutSections /></MemoryRouter>);
    expect(screen.getByRole('heading', { name: 'TIME FOR A CHANGE?' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Are you ready to Haymi Salon?' })).toBeInTheDocument();
  });
});
