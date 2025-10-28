import axios from 'axios';

// The URL of your Spring Boot backend's authentication endpoint
const API_URL = 'http://localhost:8080/api/auth/';

// Function to log in the user
const login = (username, password) => {
  return axios
    .post(API_URL + 'login', {
      username,
      password,
    })
    .then((response) => {
      // If the login is successful and a token is received
      if (response.data.token) {
        // Store the user data and JWT token in localStorage
        localStorage.setItem('user', JSON.stringify(response.data));
      }
      return response.data;
    });
};

// Function to log out the user
const logout = () => {
  // Remove the user from localStorage
  localStorage.removeItem('user');
};

// Function to get the current user's data from localStorage
const getCurrentUser = () => {
  return JSON.parse(localStorage.getItem('user'));
};

const AuthService = {
  login,
  logout,
  getCurrentUser,
};

export default AuthService;