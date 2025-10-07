// src/components/Sidebar.jsx
import React from 'react';
import { useNavigate } from "react-router-dom";
import "../styles/Sidebar.css";

function Sidebar({ activeTab, onTabChange, isOpen, onClose, isAdmin = false }) {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const userMenuItems = [
    { id: 'upload', label: 'Upload Files', icon: '📤' },
    { id: 'history', label: 'Upload History', icon: '📋' },
    { id: 'analytics', label: 'Analytics', icon: '📊' },
    { id: 'feedback', label: 'Feedback', icon: '💬' },
    { id: 'bugs', label: 'Report Bug', icon: '🐛' },
    { id: 'profile', label: 'Profile', icon: '👤' }
  ];

  const adminMenuItems = [
    { id: 'overview', label: 'System Overview', icon: '🏠' },
    { id: 'users', label: 'User Management', icon: '👥' },
    { id: 'uploads', label: 'Upload Management', icon: '📁' },
    { id: 'analytics', label: 'Analytics', icon: '📊' },
    { id: 'bugs', label: 'Bug Reports', icon: '🐛' },
    { id: 'settings', label: 'System Settings', icon: '⚙️' }
  ];

  const menuItems = isAdmin ? adminMenuItems : userMenuItems;

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div className="sidebar-overlay" onClick={onClose}></div>
      )}

      <div className={`sidebar ${isOpen ? 'sidebar-open' : ''} ${isAdmin ? 'admin-sidebar' : ''}`}>
        <div className="sidebar-header">
          <h3>{isAdmin ? 'Admin Panel' : 'Dashboard'}</h3>
          <button className="sidebar-close" onClick={onClose}>
            ✕
          </button>
        </div>

        <nav className="sidebar-nav">
          <ul className="nav-list">
            {menuItems.map((item) => (
              <li key={item.id} className="nav-item">
                <button
                  className={`nav-link ${activeTab === item.id ? 'active' : ''}`}
                  onClick={() => {
                    onTabChange(item.id);
                    if (isOpen) onClose();
                  }}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span className="nav-label">{item.label}</span>
                  {activeTab === item.id && <span className="active-indicator"></span>}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-info">
            <div className="info-item">
              <span className="info-icon">📊</span>
              <span className="info-text">AnalyseEx v2.0</span>
            </div>
            <div className="info-item">
              <span className="info-icon">🔒</span>
              <span className="info-text">Secure & Reliable</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Sidebar;
