import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import SalonFooter from './SalonFooter';

afterEach(cleanup);

describe('SalonFooter', () => {
  it('renders contact details', () => {
    render(<SalonFooter />);
    expect(screen.getByText('CONTACT DETAILS')).toHaveStyle({ color: '#fbbf24' });
  });
});
