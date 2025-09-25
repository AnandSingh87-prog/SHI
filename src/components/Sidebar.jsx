import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const nav = [
  { icon: '🏠', label: 'Home', path: '/' },
  { icon: '🧑‍🎓', label: 'Students', path: '/students' },
  { icon: '🏫', label: 'Classes', path: '/classes' },
  { icon: '📚', label: 'Records', path: '/records' },
  { icon: '📊', label: 'Statistics', path: '/statistics' },
  { icon: '⚙️', label: 'Settings', path: '/settings' },
  { icon: '💬', label: 'Staff Room', path: '/staff-room', dot: true }
]

export default function Sidebar() {
  const { pathname } = useLocation();

  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="logo" aria-label="logo">🎓</span>
        <span className="name">EduDash</span>
      </div>
      <nav>
        {nav.map(n => (
          <Link
            key={n.label}
            to={n.path}
            className={`nav-item${pathname === n.path ? ' active' : ''}`}
            aria-current={pathname === n.path ? 'page' : undefined}
          >
            <span className="icon" aria-hidden="true">{n.icon}</span>
            <span className="label">{n.label}</span>
            {n.dot && <span className="dot" />}
          </Link>
        ))}
      </nav>
      <div className="signout">
        <Link className="signout-btn" to="/signout">⎋ Sign Out</Link>
      </div>
    </aside>
  );
}
