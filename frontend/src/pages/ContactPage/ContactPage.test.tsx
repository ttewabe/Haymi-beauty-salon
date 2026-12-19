import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import ContactPage from './ContactPage';

afterEach(cleanup);

describe('ContactPage', () => {
  it('renders the contact form', () => {
    render(<ContactPage />);
    expect(screen.getByRole('heading', { name: 'CONTACT US' })).toHaveStyle({
      fontSize: '2.25rem',
    });
  });
});
