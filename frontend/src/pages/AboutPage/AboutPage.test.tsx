import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import AboutPage from './AboutPage';

beforeEach(() => {
  Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', { configurable: true, value: vi.fn() });
});

afterEach(() => {
  cleanup();
  Reflect.deleteProperty(HTMLElement.prototype, 'scrollIntoView');
});

describe('AboutPage', () => {
  it('renders the about page', () => {
    render(
      <MemoryRouter
        initialEntries={[
          { pathname: '/about', hash: '#about' },
        ]}
      >
        <AboutPage />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { name: 'TIME FOR A CHANGE?' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Are you ready to Haymi Salon?' })).toBeInTheDocument();
  });
});
