import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { registerUser } from '../../services/api';

function Register() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({
        fullName: '', email: '',
        password: '', phone: ''
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await registerUser(form);
            toast.success('Registered successfully! Please login.');
            navigate('/login');
        } catch (err) {
            toast.error(err.response?.data?.message
                || 'Registration failed!');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card shadow-lg border-0">
                        <div className="card-body p-5">
                            <h3 className="text-center
                                text-primary fw-bold mb-2">
                                🏦 BankingApp
                            </h3>
                            <h5 className="text-center
                                text-muted mb-4">
                                Create new account
                            </h5>
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label">
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        name="fullName"
                                        className="form-control"
                                        placeholder="Enter full name"
                                        value={form.fullName}
                                        onChange={handleChange}
                                        required />
                                </div>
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
                                <div className="mb-3">
                                    <label className="form-label">
                                        Password
                                    </label>
                                    <input
                                        type="password"
                                        name="password"
                                        className="form-control"
                                        placeholder="Min 6 characters"
                                        value={form.password}
                                        onChange={handleChange}
                                        required />
                                </div>
                                <div className="mb-4">
                                    <label className="form-label">
                                        Phone Number
                                    </label>
                                    <input
                                        type="text"
                                        name="phone"
                                        className="form-control"
                                        placeholder="10 digit number"
                                        value={form.phone}
                                        onChange={handleChange}
                                        required />
                                </div>
                                <button
                                    type="submit"
                                    className="btn btn-primary
                                        w-100 fw-bold"
                                    disabled={loading}>
                                    {loading
                                        ? 'Registering...'
                                        : '📝 Register'}
                                </button>
                            </form>
                            <p className="text-center mt-3 mb-0">
                                Already have an account?{' '}
                                <Link to="/login"
                                    className="text-primary">
                                    Login here
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Register;