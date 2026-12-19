import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import SalonCallToActionSection from './SalonCallToActionSection';

afterEach(cleanup);

describe('SalonCallToActionSection', () => {
  it('renders the welcome content', () => {
    render(<MemoryRouter><SalonCallToActionSection /></MemoryRouter>);
    expect(screen.getByText('Are you ready to Haymi Salon?')).toHaveStyle({
      textTransform: 'uppercase',
    });
  });
});
