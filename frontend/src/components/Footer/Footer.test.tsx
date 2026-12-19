import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import Footer from './Footer';

afterEach(cleanup);

describe('Footer', () => {
  it('renders contact details', () => {
    render(<Footer />);
    expect(screen.getByText('CONTACT DETAILS')).toHaveStyle({ color: '#fbbf24' });
  });
});
