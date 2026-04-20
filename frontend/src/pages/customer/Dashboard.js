import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getMyAccounts, createAccount }
    from '../../services/api';

function Dashboard() {
    const { user }   = useSelector((state) => state.auth);
    const [accounts, setAccounts] = useState([]);
    const [loading,  setLoading]  = useState(true);
    const [creating, setCreating] = useState(false);

    useEffect(() => { fetchAccounts(); }, []);

    const fetchAccounts = async () => {
        try {
            const res = await getMyAccounts();
            setAccounts(res.data);
        } catch (err) {
            toast.error('Failed to load accounts!');
        } finally {
            setLoading(false);
        }
    };

    const handleCreateAccount = async (type) => {
        setCreating(true);
        try {
            await createAccount({ accountType: type });
            toast.success(`${type} account created! ✅`);
            fetchAccounts();
        } catch (err) {
            toast.error(err.response?.data?.message
                || 'Failed!');
        } finally {
            setCreating(false);
        }
    };

    const totalBalance = accounts.reduce(
        (sum, acc) => sum + acc.balance, 0);

    return (
        <div className="container mt-4">

            <div className="alert alert-primary">
                <h4 className="mb-0">
                    👋 Welcome, {user?.email}!
                </h4>
            </div>

            {/* Stats Cards */}
            <div className="row mb-4">
                <div className="col-md-4 mb-3">
                    <div className="card bg-primary
                        text-white shadow text-center p-4">
                        <h6>💰 Total Balance</h6>
                        <h2 className="fw-bold">
                            ₹{totalBalance.toLocaleString()}
                        </h2>
                    </div>
                </div>
                <div className="col-md-4 mb-3">
                    <div className="card bg-success
                        text-white shadow text-center p-4">
                        <h6>🏦 Total Accounts</h6>
                        <h2 className="fw-bold">
                            {accounts.length}
                        </h2>
                    </div>
                </div>
                <div className="col-md-4 mb-3">
                    <div className="card bg-info
                        text-white shadow text-center p-4">
                        <h6>✅ Active Accounts</h6>
                        <h2 className="fw-bold">
                            {accounts.filter(
                                a => a.status === 'ACTIVE'
                            ).length}
                        </h2>
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="card shadow mb-4">
                <div className="card-header bg-light">
                    <h5 className="mb-0">⚡ Quick Actions</h5>
                </div>
                <div className="card-body d-flex
                    gap-3 flex-wrap">
                    <Link to="/transfer"
                        className="btn btn-primary">
                        💸 Fund Transfer
                    </Link>
                    <Link to="/transactions"
                        className="btn btn-success">
                        📋 Transactions
                    </Link>
                    <Link to="/loans"
                        className="btn btn-warning">
                        🏧 Apply Loan
                    </Link>
                    <button
                        className="btn btn-info text-white"
                        onClick={() =>
                            handleCreateAccount('SAVINGS')}
                        disabled={creating}>
                        ➕ New Savings Account
                    </button>
                    <button
                        className="btn btn-secondary"
                        onClick={() =>
                            handleCreateAccount('CURRENT')}
                        disabled={creating}>
                        ➕ New Current Account
                    </button>
                </div>
            </div>

            {/* Accounts Table */}
            <div className="card shadow">
                <div className="card-header bg-light">
                    <h5 className="mb-0">🏦 My Accounts</h5>
                </div>
                <div className="card-body">
                    {loading ? (
                        <p className="text-center">
                            Loading...
                        </p>
                    ) : accounts.length === 0 ? (
                        <p className="text-center text-muted">
                            No accounts found. Create one above!
                        </p>
                    ) : (
                        <div className="table-responsive">
                            <table className="table
                                table-hover align-middle">
                                <thead className="table-primary">
                                    <tr>
                                        <th>Account Number</th>
                                        <th>Type</th>
                                        <th>Balance</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {accounts.map(acc => (
                                        <tr key={acc.id}>
                                            <td>
                                                <code>
                                                {acc.accountNumber}
                                                </code>
                                            </td>
                                            <td>
                                                {acc.accountType}
                                            </td>
                                            <td className="fw-bold
                                                text-success">
                                                ₹{acc.balance
                                                .toLocaleString()}
                                            </td>
                                            <td>
                                                <span className={
                                                `badge ${acc.status
                                                === 'ACTIVE'
                                                ? 'bg-success'
                                                : 'bg-danger'}`}>
                                                {acc.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Dashboard;