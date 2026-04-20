import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { fundTransfer, getMyAccounts }
    from '../../services/api';

function Transfer() {
    const [accounts, setAccounts] = useState([]);
    const [loading,  setLoading]  = useState(false);
    const [form, setForm] = useState({
        fromAccountNumber: '',
        toAccountNumber:   '',
        amount:            '',
        description:       ''
    });

    useEffect(() => {
        getMyAccounts().then(res =>
            setAccounts(res.data));
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await fundTransfer({
                ...form,
                amount: parseFloat(form.amount)
            });
            toast.success('Transfer successful! 🎉');
            setForm({
                fromAccountNumber: '',
                toAccountNumber:   '',
                amount:            '',
                description:       ''
            });
        } catch (err) {
            toast.error(err.response?.data?.message
                || 'Transfer failed!');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-4">
            <div className="row justify-content-center">
                <div className="col-md-7">
                    <div className="card shadow">
                        <div className="card-header
                            bg-primary text-white">
                            <h5 className="mb-0">
                                💸 Fund Transfer
                            </h5>
                        </div>
                        <div className="card-body p-4">
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label">
                                        From Account
                                    </label>
                                    <select
                                        name="fromAccountNumber"
                                        className="form-select"
                                        value={form.fromAccountNumber}
                                        onChange={handleChange}
                                        required>
                                        <option value="">
                                            Select account
                                        </option>
                                        {accounts.map(acc => (
                                            <option
                                                key={acc.id}
                                                value={acc.accountNumber}>
                                                {acc.accountNumber} —
                                                ₹{acc.balance}
                                                ({acc.accountType})
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">
                                        To Account Number
                                    </label>
                                    <input
                                        type="text"
                                        name="toAccountNumber"
                                        className="form-control"
                                        placeholder="Receiver account number"
                                        value={form.toAccountNumber}
                                        onChange={handleChange}
                                        required />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">
                                        Amount (₹)
                                    </label>
                                    <input
                                        type="number"
                                        name="amount"
                                        className="form-control"
                                        placeholder="Enter amount"
                                        value={form.amount}
                                        onChange={handleChange}
                                        min="1"
                                        required />
                                </div>
                                <div className="mb-4">
                                    <label className="form-label">
                                        Description
                                    </label>
                                    <input
                                        type="text"
                                        name="description"
                                        className="form-control"
                                        placeholder="Purpose of transfer"
                                        value={form.description}
                                        onChange={handleChange} />
                                </div>
                                <button
                                    type="submit"
                                    className="btn btn-primary
                                        w-100 fw-bold"
                                    disabled={loading}>
                                    {loading
                                        ? 'Transferring...'
                                        : '💸 Transfer Now'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Transfer;