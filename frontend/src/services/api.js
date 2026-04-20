import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:8080/api'
});

API.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const registerUser  = (data) => API.post('/auth/register', data);
export const loginUser     = (data) => API.post('/auth/login', data);

export const createAccount = (data) => API.post('/accounts/create', data);
export const getMyAccounts = ()     => API.get('/accounts/my-accounts');

export const fundTransfer          = (data) => API.post('/transactions/transfer', data);
export const getTransactionHistory = (acc)  => API.get(`/transactions/history/${acc}`);

export const applyLoan   = (data) => API.post('/loans/apply', data);
export const getMyLoans  = ()     => API.get('/loans/my-loans');
export const getAllLoans  = ()     => API.get('/loans/all');
export const approveLoan = (id, acc) => API.put(`/loans/approve/${id}?accountNumber=${acc}`);
export const rejectLoan  = (id)   => API.put(`/loans/reject/${id}`);

export default API;