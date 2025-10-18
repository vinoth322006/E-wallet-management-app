import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function WalletForm() {
    const [users, setUsers] = useState([]);
    const [walletName, setWalletName] = useState("");
    const [userId, setUserId] = useState("");
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        axios
            .get("https://8080-cafdeafdcbcaaaadbfadeeefdfbafafbbaa.premiumproject.examly.io/users")
            .then((response) => setUsers(response.data))
            .catch((err) => setMessage("❌ Failed to load users"));
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();

        axios
            .post(
                `https://8080-cafdeafdcbcaaaadbfadeeefdfbafafbbaa.premiumproject.examly.io/wallets/create/${userId}`,
                null,
                { params: { walletName } }
            )
            .then((res) => {
                const createdWallet = res.data;
                const user = users.find((u) => u.userId.toString() === userId);

                if (user) {
                    // Store wallet ID + username in localStorage
                    localStorage.setItem("lastWalletId", createdWallet.walletId);
                    const walletMap = JSON.parse(localStorage.getItem("walletUserMap")) || {};
                    walletMap[createdWallet.walletId] = user.username;
                    localStorage.setItem("walletUserMap", JSON.stringify(walletMap));
                }

                // Navigate directly to wallet-details page
                navigate(`/wallet-details/${createdWallet.walletId}`);
            })
            .catch((err) => setMessage("❌ Failed to create wallet"));
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Create Wallet</h2>

            <label>Wallet Name:</label>
            <input
                type="text"
                value={walletName}
                onChange={(e) => setWalletName(e.target.value)}
                required
            />

            <label>User:</label>
            <select value={userId} onChange={(e) => setUserId(e.target.value)} required>
                <option value="">Select User</option>
                {users.map((user) => (
                    <option key={user.userId} value={user.userId}>
                        {user.username} ({user.email})
                    </option>
                ))}
            </select>

            <button type="submit">Create Wallet</button>
            {message && <p style={{ marginTop: "10px", fontWeight: "bold" }}>{message}</p>}
        </form>
    );
}

export default WalletForm;
