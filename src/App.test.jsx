import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

function getFilterGroup() {
  return screen.getByRole('group', { name: 'Filter by status' })
}

describe('status filter', () => {
  it('shows every member by default', () => {
    render(<App />)
    expect(screen.getByText('Priya')).toBeInTheDocument()
    expect(screen.getByText('Rohan')).toBeInTheDocument()
    expect(screen.getByText('Ananya')).toBeInTheDocument()
  })

  it('filters the list when a status pill is clicked', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(within(getFilterGroup()).getByRole('button', { name: 'Blocked' }))

    expect(screen.getByText('Rohan')).toBeInTheDocument()
    expect(screen.queryByText('Priya')).not.toBeInTheDocument()
    expect(screen.queryByText('Ananya')).not.toBeInTheDocument()
  })

  it('is keyboard-operable: Tab to the pill and press Enter to activate it', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.tab() // name input
    await user.tab() // Add button
    await user.tab() // "All" pill
    await user.tab() // "On track" pill
    const onTrackPill = screen.getByRole('button', { name: 'On track', pressed: false })
    expect(onTrackPill).toHaveFocus()

    await user.keyboard('{Enter}')

    expect(onTrackPill).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText('Priya')).toBeInTheDocument()
    expect(screen.getByText('Ananya')).toBeInTheDocument()
    expect(screen.queryByText('Rohan')).not.toBeInTheDocument()
  })

  it('shows an empty-state message when no member matches the filter', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(within(getFilterGroup()).getByRole('button', { name: 'Blocked' }))
    await user.click(screen.getByRole('button', { name: 'Remove Rohan' }))

    expect(screen.getByText('No members match this filter.')).toBeInTheDocument()
  })
})
