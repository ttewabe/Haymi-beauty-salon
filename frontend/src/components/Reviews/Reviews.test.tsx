import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import Reviews from './Reviews';

afterEach(cleanup);

describe('Reviews', () => {
  it('renders customer reviews', () => {
    render(<Reviews />);
    expect(screen.getByText('Customer Reviews')).toHaveStyle({ fontSize: '2.25rem' });
  });

  it('expands a long review', () => {
    render(<Reviews />);
    const readMore = screen.getAllByRole('button', { name: 'Read more' })[0];
    const card = readMore.parentElement!;
    fireEvent.click(readMore);
    expect(readMore).toHaveTextContent('Read less');
    expect(card).toHaveStyle({ minHeight: '300px' });
  });
});
