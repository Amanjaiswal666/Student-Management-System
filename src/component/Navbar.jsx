
import React from 'react'

export default function Navbar({ studentCount }) {

  return (
    <nav className="navbar">

      <div className="nav-logo">
        <span className="logo-icon">S</span>
        <h2>Student<span>Hub</span></h2>
      </div>

      <div className="nav-info">
        <span>Admin Dashboard</span>
        <div className="admin-profile">A</div>
      </div>

    </nav>
  )
}
