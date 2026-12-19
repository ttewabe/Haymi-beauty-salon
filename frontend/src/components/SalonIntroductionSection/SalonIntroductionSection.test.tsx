import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import SalonIntroductionSection from './SalonIntroductionSection';

afterEach(cleanup);

describe('SalonIntroductionSection', () => {
  it('renders the call to action', () => {
    render(<MemoryRouter><SalonIntroductionSection /></MemoryRouter>);
    expect(screen.getByRole('button', { name: 'Book Now' })).toHaveStyle({
      background: '#d97706',
    });
  });
});
