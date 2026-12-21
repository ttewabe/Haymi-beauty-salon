import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { appRoutes } from './router';

beforeEach(() => {
  Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', { configurable: true, value: vi.fn() });
});

afterEach(() => {
  cleanup();
  Reflect.deleteProperty(HTMLElement.prototype, 'scrollIntoView');
  vi.clearAllMocks();
  vi.restoreAllMocks();
});

describe('router', () => {
  it('renders the home page at the root route', () => {
    render(
      <RouterProvider router={createMemoryRouter(appRoutes, { initialEntries: ['/'] })} />,
    );

    expect(screen.getByRole('heading', { name: /HAVE PERFECT/ })).toBeInTheDocument();
  });

  it.each(['/', '/services', '/gallery'])('shows all home sections and scrolls to About from %s', (path) => {
    const router = createMemoryRouter(appRoutes, { initialEntries: [path] });
    render(<RouterProvider router={router} />);

    fireEvent.click(within(screen.getByRole('banner')).getByText('About'));
    expect(router.state.location.pathname).toBe('/about');
    expect(screen.getByRole('heading', { name: /HAVE PERFECT/ })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'TIME FOR A CHANGE?' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Are you ready to Haymi Salon?' })).toBeInTheDocument();
    expect(screen.getByText('Customer Reviews')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(HTMLElement.prototype.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth', block: 'start' });

    vi.mocked(HTMLElement.prototype.scrollIntoView).mockClear();
    fireEvent.click(within(screen.getByRole('banner')).getByText('About'));
    expect(HTMLElement.prototype.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth', block: 'start' });
  });

  it('returns to the top of home when an About URL is loaded with saved navigation state', () => {
    const router = createMemoryRouter(appRoutes, {
      initialEntries: [{ pathname: '/about', hash: '#about', state: { showAbout: true } }],
    });
    render(<RouterProvider router={router} />);

    expect(router.state.location.pathname).toBe('/');
    expect(router.state.location.hash).toBe('');
    expect(screen.getByRole('heading', { name: /HAVE PERFECT/ })).toBeInTheDocument();
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'instant' });
    expect(HTMLElement.prototype.scrollIntoView).not.toHaveBeenCalled();
  });

  it('renders the services page at the services route', () => {
    render(
      <RouterProvider router={createMemoryRouter(appRoutes, { initialEntries: ['/services'] })} />,
    );

    expect(screen.getByRole('heading', { name: 'What We Do' })).toBeInTheDocument();
  });

  it('navigates from the footer to About and back to the top of Home', () => {
    const router = createMemoryRouter(appRoutes, { initialEntries: ['/gallery'] });
    render(<RouterProvider router={router} />);
    const footer = within(screen.getByRole('contentinfo'));

    fireEvent.click(footer.getByRole('link', { name: 'About' }));
    expect(router.state.location.pathname).toBe('/about');
    expect(HTMLElement.prototype.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth', block: 'start' });

    vi.mocked(window.scrollTo).mockClear();
    fireEvent.click(footer.getByRole('link', { name: 'Home' }));
    expect(router.state.location.pathname).toBe('/');
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'instant' });
  });

  it.each(['/services', '/gallery'])('returns to home when %s is refreshed', (path) => {
    const navigationEntry: PerformanceEntry & { type: string } = {
      entryType: 'navigation',
      name: '',
      startTime: 0,
      duration: 0,
      toJSON: () => ({}),
      type: 'reload',
    };
    vi.spyOn(performance, 'getEntriesByType').mockReturnValue([navigationEntry]);
    const router = createMemoryRouter(appRoutes, { initialEntries: [path] });
    render(<RouterProvider router={router} />);

    expect(router.state.location.pathname).toBe('/');
    expect(screen.getByRole('heading', { name: /HAVE PERFECT/ })).toBeInTheDocument();
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'instant' });

    fireEvent.click(within(screen.getByRole('banner')).getByText(path === '/services' ? 'Services' : 'Gallery'));
    expect(router.state.location.pathname).toBe(path);
  });
});
