import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import About from './About';

afterEach(cleanup);

describe('About', () => {
  it('renders the about page', () => {
    render(<About />);
    expect(screen.getByRole('heading', { name: 'About Us' })).toHaveStyle({
      fontSize: '2.25rem',
    });
  });
});
