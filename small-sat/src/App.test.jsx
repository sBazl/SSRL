import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { test, expect } from 'vitest';
import App from './App';

test('renders the MEMESAT-1 home page', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /memesat-1/i })).toBeInTheDocument();
});
