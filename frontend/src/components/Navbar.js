import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../redux/slices/authSlice';

function Navbar() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { isAuthenticated, user } = useSelector(
        (state) => state.auth);

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    if (!isAuthenticated) return null;

    return (
        <nav className="navbar navbar-expand-lg
            navbar-dark bg-primary px-4">
            <span className="navbar-brand fw-bold">
                🏦 BankingApp
            </span>
            <div className="collapse navbar-collapse">
                <ul className="navbar-nav me-auto">
                    {user?.role === 'CUSTOMER' && <>
                        <li className="nav-item">
                            <Link className="nav-link"
                                to="/dashboard">
                                🏠 Dashboard
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link"
                                to="/transfer">
                                💸 Transfer
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link"
                                to="/transactions">
                                📋 Transactions
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link"
                                to="/loans">
                                🏧 Loans
                            </Link>
                        </li>
                    </>}
                    {user?.role === 'BANK_ADMIN' && <>
                        <li className="nav-item">
                            <Link className="nav-link"
                                to="/admin">
                                👑 Admin Dashboard
                            </Link>
                        </li>
                    </>}
                </ul>
                <span className="text-white me-3">
                    👤 {user?.email}
                </span>
                <button
                    className="btn btn-outline-light btn-sm"
                    onClick={handleLogout}>
                    Logout
                </button>
            </div>
        </nav>
    );
}

export default Navbar;