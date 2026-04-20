import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { getAllLoans, approveLoan, rejectLoan }
    from '../../services/api';

function AdminDashboard() {
    const [loans,         setLoans]         = useState([]);
    const [loading,       setLoading]       = useState(true);
    const [accountNumber, setAccountNumber] = useState('');
    const [selectedLoan,  setSelectedLoan]  = useState(null);

    useEffect(() => { fetchAllLoans(); }, []);

    const fetchAllLoans = async () => {
        setLoading(true);
        try {
            const res = await getAllLoans();
            setLoans(res.data);
        } catch (err) {
            toast.error('Failed to load loans!');
        } finally {
            setLoading(false);
        }
    };

    const handleApprove = async (loanId) => {
        if (!accountNumber) {
            toast.error('Enter account number!');
            return;
        }
        try {
            await approveLoan(loanId, accountNumber);
            toast.success('Loan approved! ✅');
            setAccountNumber('');
            setSelectedLoan(null);
            fetchAllLoans();
        } catch (err) {
            toast.error(err.response?.data?.message
                || 'Failed!');
        }
    };

    const handleReject = async (loanId) => {
        try {
            await rejectLoan(loanId);
            toast.success('Loan rejected!');
            fetchAllLoans();
        } catch (err) {
            toast.error('Failed!');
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
            <div className="alert alert-danger">
                <h4 className="mb-0">
                    👑 Admin Dashboard — Loan Management
                </h4>
            </div>

            {/* Stats */}
            <div className="row mb-4">
                <div className="col-md-3 mb-2">
                    <div className="card bg-primary
                        text-white shadow text-center p-3">
                        <h6>Total Loans</h6>
                        <h3>{loans.length}</h3>
                    </div>
                </div>
                <div className="col-md-3 mb-2">
                    <div className="card bg-warning
                        text-dark shadow text-center p-3">
                        <h6>Applied</h6>
                        <h3>{loans.filter(
                            l => l.status==='APPLIED'
                        ).length}</h3>
                    </div>
                </div>
                <div className="col-md-3 mb-2">
                    <div className="card bg-success
                        text-white shadow text-center p-3">
                        <h6>Approved</h6>
                        <h3>{loans.filter(
                            l => l.status==='ACTIVE'
                        ).length}</h3>
                    </div>
                </div>
                <div className="col-md-3 mb-2">
                    <div className="card bg-danger
                        text-white shadow text-center p-3">
                        <h6>Rejected</h6>
                        <h3>{loans.filter(
                            l => l.status==='REJECTED'
                        ).length}</h3>
                    </div>
                </div>
            </div>

            {/* Loans Table */}
            <div className="card shadow">
                <div className="card-header bg-danger
                    text-white">
                    <h5 className="mb-0">
                        📋 All Loan Applications
                    </h5>
                </div>
                <div className="card-body">
                    {loading ? (
                        <p className="text-center">Loading...</p>
                    ) : loans.length === 0 ? (
                        <p className="text-center text-muted">
                            No loans found!
                        </p>
                    ) : (
                        <div className="table-responsive">
                            <table className="table
                                table-hover align-middle">
                                <thead className="table-danger">
                                    <tr>
                                        <th>ID</th>
                                        <th>Applicant</th>
                                        <th>Type</th>
                                        <th>Amount</th>
                                        <th>EMI</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {loans.map(loan => (
                                        <tr key={loan.id}>
                                            <td>{loan.id}</td>
                                            <td>
                                                {loan.applicantName}
                                            </td>
                                            <td>{loan.loanType}</td>
                                            <td className="fw-bold">
                                                ₹{loan.loanAmount}
                                            </td>
                                            <td>
                                                ₹{loan.emiAmount}
                                            </td>
                                            <td>
                                                <span className={
                                                `badge ${statusColor(
                                                    loan.status)}`}>
                                                    {loan.status}
                                                </span>
                                            </td>
                                            <td>
                                            {loan.status==='APPLIED' && (
                                                selectedLoan===loan.id
                                                ? (
                                                <div className="d-flex
                                                    gap-1 flex-wrap">
                                                    <input
                                                        type="text"
                                                        className="form-control
                                                        form-control-sm"
                                                        style={{width:'140px'}}
                                                        placeholder="Account No"
                                                        value={accountNumber}
                                                        onChange={e =>
                                                        setAccountNumber(
                                                            e.target.value)} />
                                                    <button
                                                        className="btn
                                                        btn-success btn-sm"
                                                        onClick={() =>
                                                        handleApprove(
                                                            loan.id)}>
                                                        ✅
                                                    </button>
                                                    <button
                                                        className="btn
                                                        btn-secondary btn-sm"
                                                        onClick={() =>
                                                        setSelectedLoan(
                                                            null)}>
                                                        ✕
                                                    </button>
                                                </div>
                                                ) : (
                                                <div className="d-flex
                                                    gap-1">
                                                    <button
                                                        className="btn
                                                        btn-success btn-sm"
                                                        onClick={() =>
                                                        setSelectedLoan(
                                                            loan.id)}>
                                                        ✅ Approve
                                                    </button>
                                                    <button
                                                        className="btn
                                                        btn-danger btn-sm"
                                                        onClick={() =>
                                                        handleReject(
                                                            loan.id)}>
                                                        ❌ Reject
                                                    </button>
                                                </div>
                                                )
                                            )}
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

export default AdminDashboard;