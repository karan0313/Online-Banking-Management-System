import React from 'react';
import { BrowserRouter, Routes, Route, Navigate }
    from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { useSelector } from 'react-redux';

import Navbar          from './components/Navbar';
import Login           from './pages/auth/Login';
import Register        from './pages/auth/Register';
import Dashboard       from './pages/customer/Dashboard';
import Transfer        from './pages/customer/Transfer';
import Transactions    from './pages/customer/Transactions';
import Loans           from './pages/customer/Loans';
import AdminDashboard  from './pages/admin/AdminDashboard';

function PrivateRoute({ children }) {
    const { isAuthenticated } = useSelector(
        (state) => state.auth);
    return isAuthenticated
        ? children
        : <Navigate to="/login" />;
}

function AdminRoute({ children }) {
    const { user } = useSelector((state) => state.auth);
    return user?.role === 'BANK_ADMIN'
        ? children
        : <Navigate to="/dashboard" />;
}

function App() {
    return (
        <BrowserRouter>
            <Navbar />
            <ToastContainer
                position="top-right"
                autoClose={3000} />
            <Routes>
                <Route path="/"
                    element={<Navigate to="/login" />} />
                <Route path="/login"
                    element={<Login />} />
                <Route path="/register"
                    element={<Register />} />
                <Route path="/dashboard" element={
                    <PrivateRoute>
                        <Dashboard />
                    </PrivateRoute>} />
                <Route path="/transfer" element={
                    <PrivateRoute>
                        <Transfer />
                    </PrivateRoute>} />
                <Route path="/transactions" element={
                    <PrivateRoute>
                        <Transactions />
                    </PrivateRoute>} />
                <Route path="/loans" element={
                    <PrivateRoute>
                        <Loans />
                    </PrivateRoute>} />
                <Route path="/admin" element={
                    <PrivateRoute>
                        <AdminRoute>
                            <AdminDashboard />
                        </AdminRoute>
                    </PrivateRoute>} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;