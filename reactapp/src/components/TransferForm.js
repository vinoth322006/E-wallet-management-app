// import React, { useState, useEffect } from "react";
// import "./TransferForm.css";
// import { transferFunds, getAllWallets } from "../utils/api";

// const TransferForm = ({ onTransfer }) => {
//     const [wallets, setWallets] = useState([]);
//     const [sourceWalletId, setSourceWalletId] = useState("");
//     const [destinationWalletId, setDestinationWalletId] = useState("");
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

//         if (!sourceWalletId) return setError("Select source wallet");
//         if (!destinationWalletId) return setError("Select destination wallet");
//         if (sourceWalletId === destinationWalletId)
//             return setError("Source and destination wallet cannot be the same");
//         if (!amount || Number(amount) <= 0) return setError("Amount must be greater than 0");

//         try {
//             const res = await transferFunds(
//                 sourceWalletId,
//                 destinationWalletId,
//                 parseFloat(amount)
//             );
//             if (onTransfer) onTransfer(res);

//             setSuccess("✅ Transfer successful!");
//             setSourceWalletId("");
//             setDestinationWalletId("");
//             setAmount("");

//             // 🔹 refresh wallets (optional, in case balances update)
//             getAllWallets().then((data) => setWallets(data));
//         } catch {
//             setError("❌ Transfer failed");
//         }
//     };

//     return (
//         <form onSubmit={handleSubmit} className="transfer-form" data-testid="transfer-form">
//             {error && (
//                 <div className="error-msg" data-testid="transfer-form-error">
//                     {error}
//                 </div>
//             )}
//             {success && (
//                 <div className="success-msg" data-testid="transfer-form-success">
//                     {success}
//                 </div>
//             )}

//             <label htmlFor="source-wallet">Source Wallet</label>
//             <select
//                 id="source-wallet"
//                 name="sourceWallet"
//                 data-testid="source-wallet-select"
//                 value={sourceWalletId}
//                 onChange={(e) => setSourceWalletId(e.target.value)}
//                 required
//             >
//                 <option value="">Select source wallet</option>
//                 {wallets.map((w) => (
//                     <option key={w.walletId} value={w.walletId}>
//                         {w.walletName}
//                     </option>
//                 ))}
//             </select>

//             <label htmlFor="destination-wallet">Destination Wallet</label>
//             <select
//                 id="destination-wallet"
//                 name="destinationWallet"
//                 data-testid="destination-wallet-select"
//                 value={destinationWalletId}
//                 onChange={(e) => setDestinationWalletId(e.target.value)}
//                 required
//             >
//                 <option value="">Select destination wallet</option>
//                 {wallets.map((w) => (
//                     <option key={w.walletId} value={w.walletId}>
//                         {w.walletName}
//                     </option>
//                 ))}
//             </select>

//             <label htmlFor="transfer-amount">Amount</label>
//             <input
//                 id="transfer-amount"
//                 name="amount"
//                 type="number"
//                 min="0"
//                 step="0.01"
//                 data-testid="transfer-amount-input"
//                 value={amount}
//                 onChange={(e) => setAmount(e.target.value)}
//                 required
//             />

//             <button type="submit" data-testid="submit-transfer">
//                 Transfer
//             </button>
//         </form>
//     );
// };

// export default TransferForm;


import React, { useState } from "react";
import "./TransferForm.css";
import { transferFunds } from "../utils/api";

const TransferForm = ({ wallets = [], onTransfer }) => { 
const [sourceWalletId, setSourceWalletId] = useState("");
const [destinationWalletId, setDestinationWalletId] = useState("");
const [amount, setAmount] = useState("");
const [error, setError] = useState("");
const [success, setSuccess] = useState("");

const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");


    if (!sourceWalletId) return setError("Select source wallet");
    if (!destinationWalletId) return setError("Select destination wallet");
    if (sourceWalletId === destinationWalletId)
        return setError("Source and destination wallet cannot be the same");
    if (!amount || Number(amount) <= 0) return setError("Amount must be greater than 0");

    try {
        const res = await transferFunds(
            sourceWalletId,
            destinationWalletId,
            parseFloat(amount)
        );
        if (onTransfer) onTransfer(res);

        setSuccess("✅ Transfer successful!");
        setSourceWalletId("");
        setDestinationWalletId("");
        setAmount("");
    } catch {
        setError("❌ Transfer failed");
    }
};

return (
    <form onSubmit={handleSubmit} className="transfer-form" data-testid="transfer-form">
        {error && <div className="error-msg" data-testid="transfer-form-error">{error}</div>}
        {success && <div className="success-msg" data-testid="transfer-form-success">{success}</div>}

        <label htmlFor="source-wallet">Source Wallet</label>
        <select
            id="source-wallet"
            name="sourceWallet"
            data-testid="source-wallet-select"
            value={sourceWalletId}
            onChange={(e) => setSourceWalletId(e.target.value)}
        >
            <option value="">Select source wallet</option>
            {wallets.map((w) => (
                <option key={w.walletId} value={w.walletId}>
                    {w.walletName}
                </option>
            ))}
        </select>

        <label htmlFor="destination-wallet">Destination Wallet</label>
        <select
            id="destination-wallet"
            name="destinationWallet"
            data-testid="destination-wallet-select"
            value={destinationWalletId}
            onChange={(e) => setDestinationWalletId(e.target.value)}
        >
            <option value="">Select destination wallet</option>
            {wallets.map((w) => (
                <option key={w.walletId} value={w.walletId}>
                    {w.walletName}
                </option>
            ))}
        </select>

        <label htmlFor="transfer-amount">Amount</label>
        <input
            id="transfer-amount"
            name="amount"
            type="number"
            data-testid="transfer-amount-input"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
        />

        <button type="submit" data-testid="submit-transfer">💸 Transfer</button>
    </form>
);
            };
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        
export default TransferForm;
