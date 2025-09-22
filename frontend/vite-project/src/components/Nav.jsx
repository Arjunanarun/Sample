import React, { useState, useEffect } from 'react';
import './Nav.css';
import { FaSearch, FaShoppingCart, FaUser, FaBars, FaPhoneAlt } from 'react-icons/fa';

const Nav = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`navbar-container ${scrolled ? 'scrolled' : ''}`}>
      {/* --- Desktop Nav --- */}
      <div className="nav-desktop">
        <div className="nav-top">
          <div className="logo">
            <img src={"Velaan__1_-removebg-preview.png"} alt="Aindhinai Logo" />
          </div>
          <nav className="main-nav">
            <ul>
              <li><a href="#">Products</a></li>
              <li><a href="#">About</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Contact</a></li>
              <li><a href="#">Newsletter</a></li>
            </ul>
          </nav>
          <div className="nav-actions">
            <div className="cart-icon">
              <FaShoppingCart size={24} />
              <span className="cart-badge">0</span>
            </div>
            <div className="login-link">
              <FaUser size={20}/>
              {/* <span>Log in</span> */}
            </div>

          </div>
        </div>

        <div className="nav-bottom">
          <button className="browse-button">
            <FaBars />
            <span>Browse Categories</span>
          </button>
          <div className="search-bar">
            <input type="text" placeholder="Search for Products" />
            <button className="search-button">
              <FaSearch />
            </button>
          </div>
          <div className="contact-info">
            <FaPhoneAlt />
            <span>+91 98651 81972</span>
          </div>
        </div>
      </div>

      {/* --- Mobile Nav --- */}
      <div className="nav-mobile">
        <div className="mobile-top">
          <button className="hamburger"><FaBars size={20} /></button>
          <div className="mobile-logo">
            <img src={"Velaan__1_-removebg-preview.png"} alt="Aindhinai Logo" />
          </div>
          <div className="mobile-icons">
  <div className="cart-icon">
    <FaShoppingCart size={24} />
    <span className="cart-badge">0</span>
  </div>
  <FaUser size={20}/>
</div>

        </div>

        <div className="mobile-bottom">
          <div className="search-bar">
            <input type="text" placeholder="Search for Products" />
            <button className="search-button"><FaSearch /></button>
          </div>
          <button className="mobile-call">
            <FaPhoneAlt size={20} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Nav;
