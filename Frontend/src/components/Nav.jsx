import React from 'react'
import logo from '../assets/Logo.jpg'

const Nav = () => {
  return (
    <nav className="flex items-center justify-between px-6 py-2 bg-gray-100 shadow-md">
      <div className="flex items-center space-x-3">
        <img src={logo} alt="logo" className="w-10 h-10 rounded-full object-cover" />
        <h2 className="text-lg font-semibold text-gray-800">Moody Player</h2>
      </div>
    </nav>
  )
}

export default Nav
