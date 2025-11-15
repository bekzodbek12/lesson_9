import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css'
function Header() {
  return (
    <>
      <header className='header'>
        <div className="logo">Logo</div>
        <nav className='nav'>
          <Link className='link' to="/">Home</Link>
          <Link className='link' to="/about">About</Link>
          <Link className='link' to="/service">Cervices</Link>
          <Link className='link' to="/contact">Contacts</Link>
        </nav>
      </header>
    </>
  );
}

export default Header;
