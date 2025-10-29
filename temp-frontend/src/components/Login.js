import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthService from '../services/authService';
import './Login.css'; // This file now contains your Material 3 styles

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setMessage('');
    setLoading(true);

    AuthService.login(username, password).then(
      () => {
        navigate('/dashboard'); // Redirect to dashboard on success
        window.location.reload(); // Reload to update app state
      },
      (error) => {
        setLoading(false);
        setMessage('Login Failed: Invalid credentials');
      }
    );
  };

  return (
    <div className="login-container">
      <div className="card">
        <h2>Login</h2>
        <form onSubmit={handleLogin}>
          {/* --- USERNAME INPUT --- */}
          <div className="form-group">
            <input
              type="text"
              className="form-control"
              name="username"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              placeholder=" " 
            />
            <label htmlFor="username">Username</label>
          </div>

          {/* --- PASSWORD INPUT --- */}
          <div className="form-group">
            <input
              type="password"
              className="form-control"
              name="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder=" "
            />
            <label htmlFor="password">Password</label>
          </div>

          {/* --- SUBMIT BUTTON --- */}
          <div className="form-group">
            <button className="btn-primary" disabled={loading}>
              {loading && <span className="spinner"></span>}
              <span>Login</span>
            </button>
          </div>

          {/* --- ERROR MESSAGE --- */}
          {message && (
            <div className="form-group">
              <div className="alert-danger" role="alert">
                {message}
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Login;