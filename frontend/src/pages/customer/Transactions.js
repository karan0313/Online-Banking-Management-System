import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { getMyAccounts, getTransactionHistory }
    from '../../services/api';

function Transactions() {
    const [accounts,     setAccounts]     = useState([]);
    const [transactions, setTransactions] = useState([]);
    const [selected,     setSelected]     = useState('');
    const [loading,      setLoading]      = useState(false);

    useEffect(() => {
        getMyAccounts().then(res => {
            setAccounts(res.data);
            if (res.data.length > 0) {
                setSelected(res.data[0].accountNumber);
                fetchHistory(res.data[0].accountNumber);
            }
        });
    }, []);

    const fetchHistory = async (accountNumber) => {
        setLoading(true);
        try {
            const res = await getTransactionHistory(accountNumber);
            setTransactions(res.data);
        } catch (err) {
            toast.error('Failed to load transactions!');
        } finally {
            setLoading(false);
        }
    };

    const handleAccountChange = (e) => {
        setSelected(e.target.value);
        fetchHistory(e.target.value);
    };

    return (
        <div className="container mt-4">
            <div className="card shadow">
                <div className="card-header bg-success
                    text-white">
                    <h5 className="mb-0">
                        📋 Transaction History
                    </h5>
                </div>
                <div className="card-body">
                    <div className="mb-4 col-md-5">
                        <label className="form-label">
                            Select Account
                        </label>
                        <select
                            className="form-select"
                            value={selected}
                            onChange={handleAccountChange}>
                            {accounts.map(acc => (
                                <option
                                    key={acc.id}
                                    value={acc.accountNumber}>
                                    {acc.accountNumber}
                                    ({acc.accountType})
                                </option>
                            ))}
                        </select>
                    </div>

                    {loading ? (
                        <p className="text-center">Loading...</p>
                    ) : transactions.length === 0 ? (
                        <p className="text-center text-muted">
                            No transactions found!
                        </p>
                    ) : (
                        <div className="table-responsive">
                            <table className="table
                                table-hover align-middle">
                                <thead className="table-success">
                                    <tr>
                                        <th>Txn ID</th>
                                        <th>From</th>
                                        <th>To</th>
                                        <th>Amount</th>
                                        <th>Type</th>
                                        <th>Status</th>
                                        <th>Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {transactions.map(txn => (
                                        <tr key={txn.id}>
                                            <td>
                                                <small>
                                                {txn.transactionId
                                                    .substring(0,8)}
                                                ...
                                                </small>
                                            </td>
                                            <td>
                                                <small>
                                                {txn.fromAccountNumber}
                                                </small>
                                            </td>
                                            <td>
                                                <small>
                                                {txn.toAccountNumber}
                                                </small>
                                            </td>
                                            <td className="fw-bold
                                                text-success">
                                                ₹{txn.amount}
                                            </td>
                                            <td>
                                                <span className="badge
                                                    bg-info">
                                                    {txn.type}
                                                </span>
                                            </td>
                                            <td>
                                                <span className="badge
                                                    bg-success">
                                                    {txn.status}
                                                </span>
                                            </td>
                                            <td>
                                                <small>
                                                {new Date(txn.createdAt)
                                                    .toLocaleDateString()}
                                                </small>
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

export default Transactions;