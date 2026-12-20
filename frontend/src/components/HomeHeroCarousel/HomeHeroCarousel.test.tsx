import '@testing-library/jest-dom/vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import HomeHeroCarousel from './HomeHeroCarousel';

const renderHomeHeroCarousel = () =>
  render(
    <MemoryRouter initialEntries={['/']}>
      <HomeHeroCarousel />
    </MemoryRouter>,
  );

describe('HomeHeroCarousel', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('shows the first slide initially', () => {
    renderHomeHeroCarousel();

    const slide = screen
      .getByRole('heading', { name: /HAVE PERFECT\s+HAIR DAYS/ })
      .closest('[aria-hidden]');
    expect(slide).toHaveAttribute('aria-hidden', 'false');
    expect(slide).toHaveStyle({ position: 'absolute', opacity: '1' });
    expect(slide).not.toHaveAttribute('$isActive');
    expect(screen.getAllByAltText('')[0]).toHaveStyle({ width: '100%', objectFit: 'cover' });
    expect(screen.getAllByAltText('')[0].parentElement?.nextElementSibling).toHaveStyle({
      position: 'absolute',
      inset: '0',
    });
  });

  it('advances to the next slide on the timer', () => {
    renderHomeHeroCarousel();

    act(() => {
      vi.advanceTimersByTime(5000);
    });

    const slide = screen
      .getByRole('heading', { name: /LET YOUR HAIR DO THE TALKING/ })
      .closest('[aria-hidden]');
    expect(slide).toHaveAttribute('aria-hidden', 'false');
    expect(slide).toHaveStyle({ opacity: '1' });
  });

  it('allows selecting a slide with an indicator', () => {
    renderHomeHeroCarousel();

    fireEvent.click(screen.getByRole('button', { name: 'Go to slide 3' }));

    expect(
      screen
        .getByRole('heading', { name: 'YOUR HAIR IS YOUR BEST ACCESSORY' })
        .closest('[aria-hidden]'),
    ).toHaveAttribute('aria-hidden', 'false');
  });

  it('shows the salon introduction and Book Now action in a carousel slide', () => {
    renderHomeHeroCarousel();

    fireEvent.click(screen.getByRole('button', { name: 'Go to slide 4' }));

    expect(screen.getByRole('heading', { name: 'TIME FOR A CHANGE?' })).toBeInTheDocument();
    expect(screen.getByText(/Welcome to Haymi Salon/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'BOOK NOW' })).toBeInTheDocument();
  });
});
