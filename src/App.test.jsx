import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import App from './App'

test('renders student name and roll number', () => {
  render(<App />)
  expect(screen.getByText(/Abdullah Kaleem/i)).toBeTruthy()
  expect(screen.getByText(/WRONG-ROLL/i)).toBeTruthy()
})
