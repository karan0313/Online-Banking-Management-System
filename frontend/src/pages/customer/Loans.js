import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { applyLoan, getMyLoans } from '../../services/api';

function Loans() {
    const [loans,    setLoans]    = useState([]);
    const [loading,  setLoading]  = useState(false);
    const [applying, setApplying] = useState(false);
    const [form, setForm] = useState({
        loanType:     'PERSONAL',
        loanAmount:   '',
        tenureMonths: '',
        purpose:      ''
    });

    useEffect(() => { fetchLoans(); }, []);

    const fetchLoans = async () => {
        setLoading(true);
        try {
            const res = await getMyLoans();
            setLoans(res.data);
        } catch (err) {
            toast.error('Failed to load loans!');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setApplying(true);
        try {
            await applyLoan({
                ...form,
                loanAmount:   parseFloat(form.loanAmount),
                tenureMonths: parseInt(form.tenureMonths)
            });
            toast.success('Loan applied successfully! 🎉');
            setForm({
                loanType: 'PERSONAL',
                loanAmount: '',
                tenureMonths: '',
                purpose: ''
            });
            fetchLoans();
        } catch (err) {
            toast.error(err.response?.data?.message
                || 'Failed!');
        } finally {
            setApplying(false);
        }
    };

    const statusColor = (status) => {
        switch(status) {
            case 'ACTIVE':   return 'bg-success';
            case 'APPLIED':  return 'bg-warning text-dark';
            case 'REJECTED': return 'bg-danger';
            default:         return 'bg-info';
        }
    };

    return (
        <div className="container mt-4">
            <div className="row">
                <div className="col-md-5">
                    <div className="card shadow">
                        <div className="card-header
                            bg-warning text-dark">
                            <h5 className="mb-0">
                                🏧 Apply for Loan
                            </h5>
                        </div>
                        <div className="card-body p-4">
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label">
                                        Loan Type
                                    </label>
                                    <select
                                        name="loanType"
                                        className="form-select"
                                        value={form.loanType}
                                        onChange={handleChange}>
                                        <option value="PERSONAL">
                                            Personal (12.5%)
                                        </option>
                                        <option value="HOME">
                                            Home (8.5%)
                                        </option>
                                        <option value="CAR">
                                            Car (9.5%)
                                        </option>
                                        <option value="EDUCATION">
                                            Education (7.5%)
                                        </option>
                                    </select>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">
                                        Amount (₹)
                                    </label>
                                    <input
                                        type="number"
                                        name="loanAmount"
                                        className="form-control"
                                        placeholder="Min ₹1000"
                                        value={form.loanAmount}
                                        onChange={handleChange}
                                        required />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">
                                        Tenure (Months)
                                    </label>
                                    <input
                                        type="number"
                                        name="tenureMonths"
                                        className="form-control"
                                        placeholder="3 to 360"
                                        value={form.tenureMonths}
                                        onChange={handleChange}
                                        required />
                                </div>
                                <div className="mb-4">
                                    <label className="form-label">
                                        Purpose
                                    </label>
                                    <input
                                        type="text"
                                        name="purpose"
                                        className="form-control"
                                        placeholder="Reason for loan"
                                        value={form.purpose}
                                        onChange={handleChange}
                                        required />
                                </div>
                                <button
                                    type="submit"
                                    className="btn btn-warning
                                        w-100 fw-bold"
                                    disabled={applying}>
                                    {applying
                                        ? 'Applying...'
                                        : '🏧 Apply Now'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                <div className="col-md-7">
                    <div className="card shadow">
                        <div className="card-header bg-light">
                            <h5 className="mb-0">
                                📋 My Loans
                            </h5>
                        </div>
                        <div className="card-body">
                            {loading ? (
                                <p className="text-center">
                                    Loading...
                                </p>
                            ) : loans.length === 0 ? (
                                <p className="text-center
                                    text-muted">
                                    No loans found!
                                </p>
                            ) : (
                                loans.map(loan => (
                                    <div key={loan.id}
                                        className="card mb-3
                                        border-0 shadow-sm">
                                        <div className="card-body">
                                            <div className="d-flex
                                            justify-content-between">
                                                <h6 className="fw-bold">
                                                    {loan.loanType} Loan
                                                </h6>
                                                <span className={
                                                `badge ${statusColor(
                                                    loan.status)}`}>
                                                    {loan.status}
                                                </span>
                                            </div>
                                            <p className="mb-1">
                                                Amount: <b>
                                                ₹{loan.loanAmount}
                                                </b>
                                            </p>
                                            <p className="mb-1">
                                                EMI: <b>
                                                ₹{loan.emiAmount}
                                                </b>/month
                                            </p>
                                            <p className="mb-0
                                                text-muted">
                                                <small>
                                                Purpose: {loan.purpose}
                                                </small>
                                            </p>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Loans;