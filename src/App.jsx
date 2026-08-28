import { useState, useEffect } from 'react'
import './App.css'

const initialMembers = [
  { id: 1, name: 'Priya', status: 'On track' },
  { id: 2, name: 'Rohan', status: 'Blocked' },
  { id: 3, name: 'Ananya', status: 'On track' },
]

const STATUS_FILTERS = ['All', 'On track', 'Blocked']

function App() {
  const [members, setMembers] = useState(initialMembers)
  const [newName, setNewName] = useState('')
  const [secondsSinceUpdate, setSecondsSinceUpdate] = useState(0)
  const [statusFilter, setStatusFilter] = useState('All')

  const visibleMembers =
    statusFilter === 'All' ? members : members.filter((m) => m.status === statusFilter)

  // "Seconds since last update" ticker
  useEffect(() => {
    const interval = setInterval(() => {
      // Fix: functional update avoids the stale closure over secondsSinceUpdate's initial value (0) captured by this effect's empty dep array
      setSecondsSinceUpdate((prev) => prev + 1)
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  function addMember() {
    if (!newName.trim()) return
    setMembers([...members, { id: Date.now(), name: newName, status: 'On track' }])
    setNewName('')
    setSecondsSinceUpdate(0)
  }

  function removeMember(id) {
    setMembers(members.filter((m) => m.id !== id))
    setSecondsSinceUpdate(0)
  }

  function toggleStatus(id) {
    setMembers(
      members.map((m) =>
        m.id === id
          ? { ...m, status: m.status === 'On track' ? 'Blocked' : 'On track' }
          : m
      )
    )
    setSecondsSinceUpdate(0)
  }

  return (
    <div className="app">
      <header className="header-bar">
        <h1>Standup Tracker</h1>
        <span className="ticker">Last update: {secondsSinceUpdate}s ago</span>
      </header>

      <div className="add-row">
        <input
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Add a team member"
        />
        <button onClick={addMember}>Add</button>
      </div>

      <div className="filter-row" role="group" aria-label="Filter by status">
        {STATUS_FILTERS.map((status) => (
          <button
            key={status}
            type="button"
            className={`filter-pill ${statusFilter === status ? 'active' : ''}`}
            aria-pressed={statusFilter === status}
            onClick={() => setStatusFilter(status)}
          >
            {status}
          </button>
        ))}
      </div>

      {visibleMembers.length === 0 && (
        <p className="empty-state">No members match this filter.</p>
      )}

      <ul className="member-list">
        {visibleMembers.map((member) => (
          // Fix: added a stable key (member.id) so React can track each row's identity across re-renders instead of matching by position
          <li className="member-row" key={member.id}>
            <span className="member-name">{member.name}</span>
            <button
              className={`status-pill ${member.status === 'On track' ? 'ok' : 'blocked'}`}
              onClick={() => toggleStatus(member.id)}
            >
              {member.status}
            </button>
            {/* Fix: a plain div with onClick isn't focusable or operable by keyboard/screen reader; a labeled <button> is */}
            <button
              type="button"
              className="remove-icon"
              onClick={() => removeMember(member.id)}
              aria-label={`Remove ${member.name}`}
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
