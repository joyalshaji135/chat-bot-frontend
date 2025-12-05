import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  FaHome, 
  FaComments, 
  FaDatabase, 
  FaUsers, 
  FaChartBar, 
  FaCog,
  FaChevronLeft,
  FaChevronRight,
  FaQuestionCircle,
  FaLightbulb
} from 'react-icons/fa';
import './Sidebar.css';

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();

  const menuItems = [
    { path: '/', label: 'Dashboard', icon: <FaHome /> },
    { path: '/chat', label: 'Chat Interface', icon: <FaComments /> },
    { path: '/knowledge-base', label: 'Knowledge Base', icon: <FaDatabase /> },
    { path: '/admin/users', label: 'User Management', icon: <FaUsers /> },
    { path: '/admin/analytics', label: 'Analytics', icon: <FaChartBar /> },
    { path: '/admin/settings', label: 'Settings', icon: <FaCog /> },
  ];

  const quickLinks = [
    { label: 'Add New FAQ', path: '/admin/add-faq', icon: <FaQuestionCircle /> },
    { label: 'Training Data', path: '/admin/training', icon: <FaLightbulb /> },
  ];

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      {/* Toggle Button */}
      <button className="sidebar-toggle" onClick={toggleSidebar}>
        {isCollapsed ? <FaChevronRight /> : <FaChevronLeft />}
      </button>

      {/* Menu Items */}
      <nav className="sidebar-nav">
        <ul className="menu-list">
          {menuItems.map((item) => (
            <li key={item.path} className="menu-item">
              <Link
                to={item.path}
                className={`menu-link ${location.pathname === item.path ? 'active' : ''}`}
                title={isCollapsed ? item.label : ''}
              >
                <span className="menu-icon">{item.icon}</span>
                {!isCollapsed && <span className="menu-label">{item.label}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Quick Links */}
      {!isCollapsed && (
        <div className="quick-links">
          <h3 className="quick-links-title">Quick Actions</h3>
          <ul className="quick-links-list">
            {quickLinks.map((link) => (
              <li key={link.path} className="quick-link-item">
                <Link to={link.path} className="quick-link">
                  <span className="quick-link-icon">{link.icon}</span>
                  <span className="quick-link-label">{link.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Stats */}
      {!isCollapsed && (
        <div className="sidebar-stats">
          <div className="stat-item">
            <span className="stat-value">1,234</span>
            <span className="stat-label">Total Queries</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">89%</span>
            <span className="stat-label">Success Rate</span>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;