import '@testing-library/jest-dom/vitest';
import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import HomePage from './HomePage';

afterEach(cleanup);

describe('HomePage', () => {
  it('renders the home page', () => {
    const { container } = render(<MemoryRouter><HomePage /></MemoryRouter>);
    expect(container.firstChild).toBeInTheDocument();
    expect(container.firstChild).toHaveStyle({ display: 'block' });
  });
});
