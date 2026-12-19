import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import AboutPage from './AboutPage';

afterEach(cleanup);

describe('AboutPage', () => {
  it('renders the about page', () => {
    render(<AboutPage />);
    expect(screen.getByRole('heading', { name: 'About Us' })).toHaveStyle({
      fontSize: '2.25rem',
    });
  });
});
