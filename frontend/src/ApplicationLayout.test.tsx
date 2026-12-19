import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import ApplicationLayout from './ApplicationLayout';

afterEach(cleanup);

describe('ApplicationLayout', () => {
  it('renders the application layout', () => {
    render(
      <MemoryRouter>
        <ApplicationLayout />
      </MemoryRouter>,
    );

    expect(screen.getByRole('main')).toBeInTheDocument();
  });
});
