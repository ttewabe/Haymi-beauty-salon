import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import GalleryCard from './GalleryCard';

afterEach(cleanup);

describe('GalleryCard', () => {
  it('renders the category image', () => {
    render(<GalleryCard image="test.jpg" category="Haircuts" onClick={() => undefined} />);
    const image = screen.getByAltText('Haircuts image');
    expect(image).toBeInTheDocument();
    expect(image).toHaveStyle({ objectFit: 'cover' });
  });
});
