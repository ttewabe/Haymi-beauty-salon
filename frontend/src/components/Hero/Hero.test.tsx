import '@testing-library/jest-dom/vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import Hero from './Hero';

const renderHero = () =>
  render(
    <MemoryRouter initialEntries={['/']}>
      <Hero />
    </MemoryRouter>,
  );

describe('Hero', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('shows the first slide initially', () => {
    renderHero();

    const slide = screen
      .getByRole('heading', { name: /HAVE PERFECT\s+HAIR DAYS/ })
      .closest('[aria-hidden]');
    expect(slide).toHaveAttribute('aria-hidden', 'false');
    expect(slide).toHaveStyle({ position: 'absolute', opacity: '1' });
    expect(slide).not.toHaveAttribute('$isActive');
  });

  it('advances to the next slide on the timer', () => {
    renderHero();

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
    renderHero();

    fireEvent.click(screen.getByRole('button', { name: 'Go to slide 3' }));

    expect(
      screen
        .getByRole('heading', { name: 'YOUR HAIR IS YOUR BEST ACCESSORY' })
        .closest('[aria-hidden]'),
    ).toHaveAttribute('aria-hidden', 'false');
  });
});
