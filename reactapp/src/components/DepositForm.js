// import React, { useState, useEffect } from "react";
// import { depositFunds, getAllWallets } from "../utils/api";
// import "./DepositForm.css";

// const DepositForm = ({ onDeposit }) => {
//     const [wallets, setWallets] = useState([]);
//     const [walletId, setWalletId] = useState("");
//     const [amount, setAmount] = useState("");
//     const [error, setError] = useState("");
//     const [success, setSuccess] = useState("");

//     // 🔹 Fetch wallets when component mounts
//     useEffect(() => {
//         getAllWallets()
//             .then((data) => setWallets(data))
//             .catch(() => setError("❌ Failed to load wallets"));
//     }, []);

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setError("");
//         setSuccess("");

//         if (!walletId) {
//             setError("Wallet must be selected");
//             return;
//         }

//         if (!amount || Number(amount) <= 0) {
//             setError("Amount must be greater than 0");
//             return;
//         }

//         try {
//             const res = await depositFunds(walletId, parseFloat(amount));
//             if (onDeposit) onDeposit(res);

//             setSuccess(`₹${parseFloat(amount).toFixed(2)} deposited successfully`);
//             setWalletId("");
//             setAmount("");

//             // 🔹 refresh wallets after deposit (optional if API returns updated balance)
//             getAllWallets().then((data) => setWallets(data));
//         } catch (err) {
//             console.error("Deposit error:", err.response || err);
//             setError("Deposit failed. Try again.");
//         }
//     };

//     return (
//         <form onSubmit={handleSubmit} className="deposit-card fade-in">
//             <h2 className="deposit-title">Deposit Funds</h2>

//             {error && <div className="form-message error">{error}</div>}
//             {success && <div className="form-message success">{success}</div>}

//             <label htmlFor="wallet">Wallet</label>
//             <select
//                 id="wallet"
//                 value={walletId}
//                 onChange={(e) => setWalletId(e.target.value)}
//                 required
//             >
//                 <option value="">Select wallet</option>
//                 {wallets.map((w) => (
//                     <option key={w.walletId} value={w.walletId}>
//                         {w.walletName}
//                     </option>
//                 ))}
//             </select>

//             <label htmlFor="amount">Amount</label>
//             <input
//                 id="amount"
//                 type="number"
//                 min="0"
//                 step="0.01"
//                 value={amount}
//                 onChange={(e) => setAmount(e.target.value)}
//                 placeholder="Enter amount"
//                 required
//             />

//             <button type="submit" className="deposit-button">
//                 Deposit
//             </button>
//         </form>
//     );
// };

// export default DepositForm;
import React, { useState } from 'react';
import { depositFunds } from '../utils/api';
import './DepositForm.css';

const DepositForm = ({ wallets = [], onDeposit }) => {
    const [walletId, setWalletId] = useState('');
    const [amount, setAmount] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (!walletId) {
            setError('Wallet must be selected');
            return;
        }

        if (!amount || Number(amount) <= 0) {
            setError('Amount must be greater than 0');
            return;
        }

        try {
            const res = await depositFunds(walletId, parseFloat(amount));
            if (onDeposit) onDeposit(res);

            setSuccess('Deposit successful');
            setWalletId('');
            setAmount('');
        } catch {
            setError('Deposit failed');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="deposit-form">
            {error && (
                <div className="form-message error" data-testid="deposit-form-error">
                    {error}
                </div>
            )}

            {success && (
                <div className="form-message success" data-testid="deposit-form-success">
                    {success}
                </div>
            )}

            <label htmlFor="wallet" className="form-label">
                Wallet
            </label>
            <select
                id="wallet"
                className="form-select"
                data-testid="wallet-select"
                value={walletId}
                onChange={(e) => setWalletId(e.target.value)}
            >
                <option value="">Select wallet</option>
                {wallets.map((w) => (
                    <option key={w.walletId} value={w.walletId}>
                        {w.walletName}
                    </option>
                ))}
            </select>

            <label htmlFor="amount" className="form-label">
                Amount
            </label>
            <input
                id="amount"
                type="number"
                className="form-input"
                data-testid="deposit-amount-input"
                value={amount}
                onChange={(e) => setAmount(e.target.value)} />

            <button
                type="submit"
                className="form-button"
                data-testid="deposit-submit"
                aria-label="Deposit"
            >
                Deposit
            </button>
        </form>
    );
};

export default DepositForm;

