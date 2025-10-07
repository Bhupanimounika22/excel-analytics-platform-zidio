import React, { useEffect, useState } from 'react';
import '../styles/Navbar.css';

function Navbar({ user, onLogout, onMenuClick, isAdmin = false }) {
  const [showDropdown, setShowDropdown] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogoutClick = () => {
    setShowDropdown(false);
    onLogout();
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-left">
        <button className="menu-toggle" onClick={onMenuClick}>
          <span className="menu-icon">☰</span>
        </button>
        
        <div className="navbar-brand">
          <span className="brand-icon">📊</span>
          <span className="brand-text">AnalyseEx</span>
          {isAdmin && <span className="admin-badge">Admin</span>}
        </div>
      </div>

      <div className="navbar-center">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search files, charts, or insights..."
            className="search-input"
            disabled
          />
          <button className="search-btn" disabled>
            <span className="search-icon">🔍</span>
          </button>
        </div>
      </div>

      <div className="navbar-right">
        <div className="navbar-actions">
          {/* Notifications and help buttons removed - no functionality implemented */}
        </div>

        <div className="user-menu">
          <button 
            className="user-profile"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            <img 
              src="/assets/profile.png" 
              alt="Profile" 
              className="profile-avatar"
            />
            <div className="user-info">
              <span className="user-name">{user?.name || 'User'}</span>
              <span className="user-role">{isAdmin ? 'Administrator' : 'User'}</span>
            </div>
            <span className="dropdown-arrow">▼</span>
          </button>

          {showDropdown && (
            <div className="user-dropdown">
              <div className="dropdown-header">
                <img 
                  src="/assets/profile.png" 
                  alt="Profile" 
                  className="dropdown-avatar"
                />
                <div className="dropdown-user-info">
                  <span className="dropdown-name">{user?.name || 'User'}</span>
                  <span className="dropdown-email">{user?.email || 'user@example.com'}</span>
                </div>
              </div>
              
              <div className="dropdown-menu">
                <button className="dropdown-item" onClick={() => {
                  setShowDropdown(false);
                  // Navigate to profile tab in dashboard
                  window.location.href = '/dashboard';
                }}>
                  <span className="item-icon">👤</span>
                  <span>Profile Settings</span>
                </button>
                
                <div className="dropdown-divider"></div>
                
                <button className="dropdown-item" onClick={handleLogoutClick}>
                  <span className="item-icon">🚪</span>
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile menu overlay */}
      {showDropdown && (
        <div 
          className="dropdown-overlay" 
          onClick={() => setShowDropdown(false)}
        ></div>
      )}
    </nav>
  );
}

export default Navbar;
