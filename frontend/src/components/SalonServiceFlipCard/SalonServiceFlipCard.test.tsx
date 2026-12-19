import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import SalonServiceFlipCard from './SalonServiceFlipCard';

afterEach(cleanup);

describe('SalonServiceFlipCard', () => {
  it('renders the service title', () => {
    render(<MemoryRouter><SalonServiceFlipCard img="test.jpg" title="Haircuts" id={1} category="Haircuts" /></MemoryRouter>);
    const title = screen.getByText('Haircuts');
    expect(title).toBeInTheDocument();
    expect(title).toHaveStyle({ color: '#ffffff' });
    const card = screen.getByTestId('service-card-inner');
    expect(card).toHaveStyle({ transform: 'rotateY(0)' });
    fireEvent.mouseEnter(card.parentElement!);
    expect(card).toHaveStyle({ transform: 'rotateY(180deg)' });
  });
});
