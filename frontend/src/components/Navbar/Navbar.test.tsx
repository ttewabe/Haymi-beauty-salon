import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import Navbar from './Navbar';

afterEach(cleanup);

describe('Navbar', () => {
  it('renders the main links', () => {
    render(<Navbar />);
    expect(screen.getByText('Services')).toHaveStyle({ textTransform: 'uppercase' });
  });
});
