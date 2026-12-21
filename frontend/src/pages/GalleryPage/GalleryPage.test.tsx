import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import GalleryPage from './GalleryPage';

afterEach(cleanup);

describe('GalleryPage', () => {
  it('renders gallery categories', () => {
    render(<MemoryRouter><GalleryPage /></MemoryRouter>);
    expect(screen.getByRole('heading', { name: 'Gallery' })).toHaveStyle({ background: '#000000' });
  });

  it('opens an enlarged image and closes it', () => {
    render(<MemoryRouter><GalleryPage /></MemoryRouter>);
    fireEvent.click(screen.getAllByAltText(/image$/)[0]);
    expect(screen.getByAltText('Enlarged view')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Close image' }));
    expect(screen.queryByAltText('Enlarged view')).not.toBeInTheDocument();
  });

  it('renders a Book Now action', () => {
    render(<MemoryRouter><GalleryPage /></MemoryRouter>);
    expect(screen.getByRole('button', { name: 'Book Now' })).toBeInTheDocument();
  });
});
