import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FiSearch, FiMenu, FiX, FiMessageCircle } from 'react-icons/fi';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled]       = useState(false);
  const [menuOpen, setMenuOpen]       = useState(false);
  const [searchOpen, setSearchOpen]   = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu/search on route change
  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
    setSearchQuery('');
  }, [location]);

  const isHome        = location.pathname === '/';
  const isTransparent = isHome && !scrolled;

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (q) {
      navigate(`/products?search=${encodeURIComponent(q)}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''} ${isTransparent ? 'transparent' : ''}`}>
        <div className="navbar-inner">
          {/* Left nav */}
          <div className="nav-left">
            <Link to="/products"  className={`nav-link ${location.pathname === '/products'  ? 'active' : ''}`}>Shop</Link>
            <Link to="/customize" className={`nav-link ${location.pathname === '/customize' ? 'active' : ''}`}>Customize</Link>
            <Link to="/about"     className={`nav-link ${location.pathname === '/about'     ? 'active' : ''}`}>About</Link>
          </div>

          {/* Logo */}
          <Link to="/" className="nav-logo">
            <span className="logo-main">MADR</span>
            <span className="logo-sub">FASHION BRAND</span>
          </Link>

          {/* Right nav */}
          <div className="nav-right">
            <button
              className="nav-icon-btn"
              onClick={() => { setSearchOpen(!searchOpen); setMenuOpen(false); }}
              aria-label="Search"
            >
              {searchOpen ? <FiX size={18} /> : <FiSearch size={18} />}
            </button>
            <a
              href="https://wa.me/918608154450"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-icon-btn whatsapp-btn"
              aria-label="WhatsApp"
            >
              <FiMessageCircle size={18} />
            </a>
            <Link to="/contact" className="nav-link hide-mobile">Contact</Link>
            <button
              className="nav-icon-btn menu-btn"
              onClick={() => { setMenuOpen(!menuOpen); setSearchOpen(false); }}
              aria-label="Menu"
            >
              {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>
          </div>
        </div>

        {/* Search bar */}
        <div className={`search-bar ${searchOpen ? 'open' : ''}`}>
          <form onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search T-shirts by name or colour..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus={searchOpen}
            />
            <button type="submit"><FiSearch size={18} /></button>
          </form>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {menuOpen && <div className="mobile-overlay" onClick={() => setMenuOpen(false)} />}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-inner">
          <Link to="/"          className="mobile-nav-link">Home</Link>
          <Link to="/products"  className="mobile-nav-link">Shop T-Shirts</Link>
          <Link to="/customize" className="mobile-nav-link">Customize</Link>
          <Link to="/about"     className="mobile-nav-link">About Us</Link>
          <Link to="/contact"   className="mobile-nav-link">Contact</Link>
          <a
            href="https://wa.me/918608154450"
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-nav-link whatsapp-link"
          >
            <FiMessageCircle size={16} /> Order on WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
