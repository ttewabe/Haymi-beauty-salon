import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { appRoutes } from './router';

afterEach(cleanup);

describe('router', () => {
  it('renders the services page at the services route', () => {
    render(
      <RouterProvider router={createMemoryRouter(appRoutes, { initialEntries: ['/services'] })} />,
    );

    expect(screen.getByRole('heading', { name: 'What We Do' })).toBeInTheDocument();
  });
});
