import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { appRoutes } from './router';

afterEach(cleanup);

describe('router', () => {
  it('renders the home page at the root route', () => {
    render(
      <RouterProvider router={createMemoryRouter(appRoutes, { initialEntries: ['/'] })} />,
    );

    expect(screen.getByRole('heading', { name: /HAVE PERFECT/ })).toBeInTheDocument();
  });

  it('renders the gallery page at the gallery route', () => {
    render(
      <RouterProvider router={createMemoryRouter(appRoutes, { initialEntries: ['/gallery'] })} />,
    );

    expect(screen.getByRole('heading', { name: 'Gallery' })).toBeInTheDocument();
  });
});
