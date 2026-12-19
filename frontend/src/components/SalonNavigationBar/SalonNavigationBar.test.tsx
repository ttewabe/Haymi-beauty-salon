import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import SalonNavigationBar from './SalonNavigationBar';

afterEach(cleanup);

describe('SalonNavigationBar', () => {
  it('renders the main links', () => {
    render(<SalonNavigationBar />);
    expect(screen.getByText('Services')).toHaveStyle({ textTransform: 'uppercase' });
  });
});
