import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './examNavigationStyles.css';

const ExamNavigation = () => {
  const location = useLocation();
  const { logout, user } = useAuth();
  const isAdmin = user?.role === 'admin';

  return (
    <nav className="exam-nav">
      <div className="nav-container">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <h2 className="exam-nav-title">Exam Modules</h2>
          <span style={{
            fontSize: '0.75rem',
            background: isAdmin ? '#7c3aed' : '#0891b2',
            color: '#fff',
            padding: '2px 10px',
            borderRadius: '20px',
            fontWeight: '600',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            {isAdmin ? 'Admin' : 'Teacher'}
          </span>
          <span style={{ fontSize: '0.85rem', color: '#6b7280' }}>
            {user?.name}
          </span>
        </div>
        <div className="nav-buttons">
          {isAdmin && (
            <Link to="/" style={{ textDecoration: 'none' }}>
              <button className={`nav-button ${location.pathname === '/' ? 'active' : ''}`}>
                Dashboard
              </button>
            </Link>
          )}
          <Link to="/opener" style={{ textDecoration: 'none' }}>
            <button className={`nav-button ${location.pathname === '/opener' ? 'active' : ''}`}>
              Opener
            </button>
          </Link>
          <Link to="/midterm" style={{ textDecoration: 'none' }}>
            <button className={`nav-button ${location.pathname === '/midterm' ? 'active' : ''}`}>
              Midterm
            </button>
          </Link>
          <Link to="/endterm" style={{ textDecoration: 'none' }}>
            <button className={`nav-button ${location.pathname === '/endterm' ? 'active' : ''}`}>
              Endterm
            </button>
          </Link>
          {isAdmin && (
            <>
              <Link to="/reports" style={{ textDecoration: 'none' }}>
                <button className={`nav-button ${location.pathname === '/reports' ? 'active' : ''}`}>
                  Reports
                </button>
              </Link>
              <Link to="/students" style={{ textDecoration: 'none' }}>
                <button className={`nav-button ${location.pathname === '/students' ? 'active' : ''}`}>
                  Students
                </button>
              </Link>
              <Link to="/results-manager" style={{ textDecoration: 'none' }}>
                <button className={`nav-button ${location.pathname === '/results-manager' ? 'active' : ''}`}>
                  Results Manager
                </button>
              </Link>
              <Link to="/users" style={{ textDecoration: 'none' }}>
                <button className={`nav-button ${location.pathname === '/users' ? 'active' : ''}`}>
                  Users
                </button>
              </Link>
            </>
          )}
          <Link to="/change-password" style={{ textDecoration: 'none' }}>
            <button className={`nav-button ${location.pathname === '/change-password' ? 'active' : ''}`}>
              My Password
            </button>
          </Link>
          <button
            className="nav-button logout-button"
            onClick={logout}
            style={{
              backgroundColor: '#ef4444',
              marginLeft: '20px',
              border: 'none',
              color: 'white',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default ExamNavigation;
