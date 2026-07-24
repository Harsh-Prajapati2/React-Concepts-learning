import React from 'react'
import {Link, NavLink} from 'react-router-dom';

const Navbar = () => {
  return (
    <div className="navbar">
        <NavLink className={({isActive}) => isActive ? 'active-link' : ''} to="/">Home</NavLink>
        <NavLink className={({isActive}) => isActive ? 'active-link' : ''} to="/about">About</NavLink>
        <NavLink className={({isActive}) => isActive ? 'active-link' : ''} to="/contact">Contact</NavLink>
        <NavLink className={({isActive}) => isActive ? 'active-link' : ''} to="/blog">Blog</NavLink>
    </div>
  )
}

export default Navbar