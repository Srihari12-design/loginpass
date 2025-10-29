import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthService from '../services/authService';
import UserService from '../services/userService';
import './Dashboard.css'; // We will create this file next for styling

const Dashboard = () => {
    const navigate = useNavigate();
    const [users, setUsers] = useState([]);

    useEffect(() => {
        // Fetch users when the component loads
        UserService.getUsers().then(
            (response) => {
                setUsers(response.data);
            },
            (error) => {
                console.log("Could not fetch users.", error);
                // If token is invalid or expired, log out
                if (error.response && error.response.status === 401) {
                    AuthService.logout();
                    navigate('/login');
                }
            }
        );
    }, [navigate]);

    const handleLogout = () => {
        AuthService.logout();
        navigate('/login');
    };

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h1>Welcome to the Dashboard</h1>
                <button onClick={handleLogout} className="btn-logout">Logout</button>
            </header>

            <main>
                <div className="card">
                    <h2>Registered Users</h2>
                    <div className="user-table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>User ID</th>
                                    <th>Username</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((user) => (
                                    <tr key={user.id}>
                                        <td>{user.id}</td>
                                        <td>{user.username}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;