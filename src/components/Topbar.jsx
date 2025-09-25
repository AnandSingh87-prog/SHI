import React from 'react'

export default function Topbar() {
  return (
    <div className="topbar">
      <div className="search">
        <input placeholder="Search Class, Documents, Activities..." />
      </div>
      <div className="actions">
        <button title="Light/Dark">🌗</button>
        <button title="Notifications">🔔</button>
        <button title="Settings">⚙️</button>
        <div className="avatar" title="Profile">
          <img src="https://i.pravatar.cc/40?img=12" alt="User avatar" />
        </div>
      </div>
    </div>
  )
}
