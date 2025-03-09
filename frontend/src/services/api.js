import axios from 'axios';
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
export const loginUser = (credentials) => axios.post(`${API_URL}/auth/login`, credentials);
export const createTransaction = (transaction) => axios.post(`${API_URL}/transactions/create`, transaction);