import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { loginUser } from '../../services/api';
import { loginSuccess } from '../../redux/slices/authSlice';

function Login() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({
        email: '', password: ''
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await loginUser(form);
            dispatch(loginSuccess(res.data));
            toast.success('Login successful! 🎉');
            if (res.data.role === 'BANK_ADMIN') {
                navigate('/admin');
            } else {
                navigate('/dashboard');
            }
        } catch (err) {
            toast.error(err.response?.data?.message
                || 'Login failed!');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-5">
                    <div className="card shadow-lg border-0">
                        <div className="card-body p-5">
                            <h3 className="text-center
                                text-primary fw-bold mb-2">
                                🏦 BankingApp
                            </h3>
                            <h5 className="text-center
                                text-muted mb-4">
                                Login to your account
                            </h5>
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        className="form-control"
                                        placeholder="Enter email"
                                        value={form.email}
                                        onChange={handleChange}
                                        required />
                                </div>
                                <div className="mb-4">
                                    <label className="form-label">
                                        Password
                                    </label>
                                    <input
                                        type="password"
                                        name="password"
                                        className="form-control"
                                        placeholder="Enter password"
                                        value={form.password}
                                        onChange={handleChange}
                                        required />
                                </div>
                                <button
                                    type="submit"
                                    className="btn btn-primary
                                        w-100 fw-bold"
                                    disabled={loading}>
                                    {loading
                                        ? 'Logging in...'
                                        : '🔐 Login'}
                                </button>
                            </form>
                            <p className="text-center mt-3 mb-0">
                                Don't have an account?{' '}
                                <Link to="/register"
                                    className="text-primary">
                                    Register here
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;