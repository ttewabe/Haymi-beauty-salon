import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import Contact from './Contact';

afterEach(cleanup);

describe('Contact', () => {
  it('renders the contact form', () => {
    render(<Contact />);
    expect(screen.getByRole('heading', { name: 'CONTACT US' })).toHaveStyle({
      fontSize: '2.25rem',
    });
  });
});
