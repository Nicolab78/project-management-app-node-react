import React from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../services/authService';
import '../styles/Dashboard.css';

function Dashboard() {
  const navigate = useNavigate();
  const user = authService.getCurrentUser();

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Project Management</h1>
        <div className="dashboard-user">
          <span>Welcome, {user?.username}!</span>
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="welcome-card">
          <h2>Welcome to your Dashboard!</h2>
          <p>Projects and tasks features coming soon...</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;