import axios from 'axios';
import AuthService from './authService';

const API_URL = 'http://localhost:8080/api/';

const getUsers = () => {
    const currentUser = AuthService.getCurrentUser();
    const token = currentUser ? currentUser.token : '';

    return axios.get(API_URL + 'users', {
        headers: {
            Authorization: 'Bearer ' + token
        }
    });
};

const UserService = {
    getUsers,
};

export default UserService;