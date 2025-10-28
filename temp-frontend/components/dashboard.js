import React from 'react';
import { useNavigate } from 'react-router-dom';
import AuthService from '../services/authService';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    AuthService.logout();
    navigate('/login');
  };

  const currentUser = AuthService.getCurrentUser();

  return (
    <div className="dashboard-container">
      <header>
        <h1>Welcome to Your Dashboard</h1>
        <p>Hello, you are logged in!</p>
      </header>
      <main>
        <div className="card">
          <h3>Your Profile</h3>
          <p>
            <strong>Token:</strong> {currentUser.token.substring(0, 20)}...
          </p>
        </div>
        <button onClick={handleLogout} className="btn-logout">
          Logout
        </button>
      </main>
    </div>
  );
};

export default Dashboard;