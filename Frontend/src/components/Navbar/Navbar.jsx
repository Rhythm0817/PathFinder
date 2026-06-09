import React from 'react'
import './Navbar.css'

const Navbar = ({ title = 'PathFinder' }) => {
  return (
    <header className="pf-navbar">
      <div className="pf-navbar-inner">
        <h1 className="pf-title">{title}</h1>
      </div>
    </header>
  )
}

export default Navbar
