import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';

const Navbar = ({ cartCount, user, setUser }) => {
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <nav className="navbar">
      <Link to="/" style={{color: 'white', textDecoration: 'none', fontSize: '1.3rem', fontWeight: '900'}}>
         DOMINO'S
      </Link>
      
      <div className="nav-links">
        {user && (
          <>
            <Link to="/home">Home</Link>
            <Link to="/menu">Menu</Link>
            <Link to="/cart">cart({cartCount})</Link>
            <Link to="/delivery">Track Order</Link>
            <Link to="/contact">Contact</Link>
            <button onClick={() => setUser(null)} className="btn-red" style={{padding: '5px 10px'}}>Logout</button>
          </>
        )}
        <button onClick={toggleTheme} className="theme-btn">
  {isDarkMode ? 'Light Mode' : 'Dark Mode'}
</button>
      </div>
    </nav>
  );
};

export default Navbar;