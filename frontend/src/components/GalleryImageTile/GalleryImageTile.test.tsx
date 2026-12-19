import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import GalleryImageTile from './GalleryImageTile';

afterEach(cleanup);

describe('GalleryImageTile', () => {
  it('renders the category image', () => {
    render(<GalleryImageTile image="test.jpg" category="Haircuts" onClick={() => undefined} />);
    const image = screen.getByAltText('Haircuts image');
    expect(image).toBeInTheDocument();
    expect(image).toHaveStyle({ objectFit: 'cover' });
  });
});
