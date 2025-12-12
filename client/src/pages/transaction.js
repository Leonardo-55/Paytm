import React, { useState, useEffect } from "react";
import axios from "axios";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function Transaction() {
    const [user, setUser] = useState(null);
    const [transactions, setTransactions] = useState([]);
    const [receiverUpi, setReceiverUpi] = useState('');
    const [amount, setAmount] = useState('');
    const [message, setMessage] = useState('');

    useEffect(() => {
        const fetchUserAndTransactions = async () => {
            try {
                const storedUser = JSON.parse(localStorage.getItem('user'));
                if (storedUser) {
                    setUser(storedUser);
                    fetchTransactions(storedUser.upi_id);
                    fetchBalance(storedUser.upi_id);
                }
            } catch (error) {
                console.error('Error fetching user data:', error);
            }
        };
        fetchUserAndTransactions();
    }, []);

    const fetchTransactions = async (upi_id) => {
        try {
            const response = await axios.get(`http://localhost:5000/api/transactions/${upi_id}`);
            setTransactions(response.data);
        } catch (error) {
            console.error('Error fetching transactions:', error);
        }
    };

    const fetchBalance = async (upi_id) => {
        try {
            const response = await axios.get(`http://localhost:5000/api/user/${upi_id}`);
            setUser(response.data);
        } catch (error) {
            console.error('Error fetching balance:', error);
        }
    };

    const handleTransaction = async () => {
        if (!amount || !receiverUpi) {
            setMessage('Please provide amount and receiver UPI ID.');
            return;
        }
        try {
            const response = await axios.post('http://localhost:5000/api/transaction', {
                sender_upi_id: user.upi_id,
                receiver_upi_id: receiverUpi,
                amount: parseFloat(amount)
            });
            setMessage(response.data.message || "Transaction Successful!");
            if (response.status === 200) {
                fetchTransactions(user.upi_id);
                fetchBalance(user.upi_id);
                setAmount('');
                setReceiverUpi('');
            }
        } catch (error) {
            console.error('Error making transaction:', error);
            setMessage('Transaction failed.');
        }
    };

    const chartData = transactions
        .map(tx => ({
            timestamp: new Date(tx.timestamp).toLocaleDateString(),
            amount: tx.amount,
        }))
        .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

    return (
        <div
            style={{
                minHeight: "100vh",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                padding: "2rem 1rem",
            }}
        >
            <div className="container">
                <div className="row justify-content-center">

                    {/* User Info Card */}
                    {user && (
                        <div className="col-lg-8 mb-5">
                            <div className="card shadow-lg border-0 rounded-4 overflow-hidden">
                                <div className="card-header bg-dark text-white text-center py-4">
                                    <h3 className="mb-0">Welcome, {user.name || user.email.split("@")[0]}!</h3>
                                </div>
                                <div className="card-body bg-white p-4 text-center">
                                    <div className="row text-start">
                                        <div className="col-md-4 mb-3">
                                            <strong className="text-muted">Email</strong>
                                            <p className="fs-5">{user.email}</p>
                                        </div>
                                        <div className="col-md-4 mb-3">
                                            <strong className="text-muted">UPI ID</strong>
                                            <p className="fs-5 text-primary fw-bold">{user.upi_id}</p>
                                        </div>
                                        <div className="col-md-4 mb-3">
                                            <strong className="text-muted">Balance</strong>
                                            <p className="fs-4 text-success fw-bold">₹{user.balance}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Send Money Card */}
                    <div className="col-lg-6 mb-5">
                        <div className="card shadow-lg border-0 rounded-4">
                            <div className="card-header bg-dark text-white text-center">
                                <h4 className="mb-0">Send Money</h4>
                            </div>
                            <div className="card-body p-4">
                                <div className="mb-3">
                                    <input
                                        type="text"
                                        className="form-control form-control-lg rounded-3"
                                        placeholder="Receiver UPI ID (e.g. raj@paygate)"
                                        value={receiverUpi}
                                        onChange={(e) => setReceiverUpi(e.target.value)}
                                    />
                                </div>
                                <div className="mb-4">
                                    <input
                                        type="number"
                                        className="form-control form-control-lg rounded-3"
                                        placeholder="Amount in ₹"
                                        value={amount}
                                        onChange={(e) => setAmount(e.target.value)}
                                    />
                                </div>
                                <button
                                    onClick={handleTransaction}
                                    className="btn btn-dark btn-lg w-100 rounded-3 fw-bold"
                                >
                                    Send Money
                                </button>
                                {message && (
                                    <div className={`alert mt-3 text-center ${message.includes('Success') || message.includes('successful') ? 'alert-success' : 'alert-danger'}`}>
                                        {message}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Transaction History */}
                    <div className="col-12 mb-5">
                        <div className="card shadow-lg border-0 rounded-4 overflow-hidden">
                            <div className="card-header bg-primary text-white text-center">
                                <h4 className="mb-0">Transaction History</h4>
                            </div>
                            <div className="card-body p-0">
                                <div className="table-responsive">
                                    <table className="table table-hover mb-0">
                                        <thead className="table-light">
                                            <tr>
                                                <th>Type</th>
                                                <th>From</th>
                                                <th>To</th>
                                                <th>Amount</th>
                                                <th>Date & Time</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {transactions.length === 0 ? (
                                                <tr>
                                                    <td colSpan="5" className="text-center py-5 text-muted">
                                                        No transactions yet.
                                                    </td>
                                                </tr>
                                            ) : (
                                                transactions.map((tx) => (
                                                    <tr key={tx._id}>
                                                        <td>
                                                            {tx.sender_upi_id === user?.upi_id ? 'Sent' : 'Received'}
                                                        </td>
                                                        <td>{tx.sender_upi_id}</td>
                                                        <td>{tx.receiver_upi_id}</td>
                                                        <td className="fw-bold text-danger">
                                                            {tx.sender_upi_id === user?.upi_id ? "-" : "+"}₹{tx.amount}
                                                        </td>
                                                        <td>{new Date(tx.timestamp).toLocaleString()}</td>
                                                    </tr>
                                                ))
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Graph */}
                    {transactions.length > 0 && (
                        <div className="col-12">
                            <div className="card shadow-lg border-0 rounded-4">
                                <div className="card-header bg-info text-white text-center">
                                    <h4 className="mb-0">Transaction Trend</h4>
                                </div>
                                <div className="card-body bg-white">
                                    <ResponsiveContainer width="100%" height={400}>
                                        <LineChart data={chartData}>
                                            <CartesianGrid strokeDasharray="5 5" />
                                            <XAxis dataKey="timestamp" />
                                            <YAxis />
                                            <Tooltip formatter={(value) => `₹${value}`} />
                                            <Legend />
                                            <Line
                                                type="monotone"
                                                dataKey="amount"
                                                stroke="#764ba2"
                                                strokeWidth={4}
                                                dot={{ fill: "#667eea", r: 6 }}
                                                name="Amount"
                                            />
                                        </LineChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}