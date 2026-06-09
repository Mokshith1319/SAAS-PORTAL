import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Sidebar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="sidebar">
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ color: 'var(--primary-color)' }}>SaaS Portal</h2>
        <p style={{ fontSize: '0.875rem' }}>Role: <span className="badge badge-active">{user?.role}</span></p>
      </div>

      <nav style={{ flex: 1 }}>
        <NavLink to="/dashboard" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} end>
          Dashboard
        </NavLink>
        {user?.role === 'Admin' && (
          <NavLink to="/dashboard/plans" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            Manage Plans
          </NavLink>
        )}
      </nav>

      <button className="btn btn-secondary" onClick={handleLogout} style={{ marginTop: 'auto' }}>
        Logout
      </button>
    </div>
  );
};

export default Sidebar;
