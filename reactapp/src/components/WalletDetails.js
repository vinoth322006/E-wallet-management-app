import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getWalletById } from "../utils/api";
import "./WalletDetails.css"; // Import the new CSS

const WalletDetails = () => {
    const { walletId: paramWalletId } = useParams();
    const [wallet, setWallet] = useState(null);
    const [username, setUsername] = useState("");

    useEffect(() => {
        const walletId = paramWalletId || localStorage.getItem("lastWalletId");
        if (!walletId) {
            console.warn("⚠️ No walletId available");
            return;
        }

        getWalletById(walletId)
            .then((res) => {
                setWallet(res);
                const walletMap = JSON.parse(localStorage.getItem("walletUserMap")) || {};
                setUsername(walletMap[walletId] || "");
            })
            .catch((err) => {
                console.error("Error fetching wallet:", err);
                setWallet(null);
            });
    }, [paramWalletId]);

    if (!wallet) return <p className="loading-text">Loading wallet details...</p>;

    return (
        <div className="wallet-container">
            <div className="wallet-card fade-in">
                <h2 className="wallet-title">Wallet Details</h2>
                {username && (
                    <p>
                        <strong>Username:</strong> {username}
                    </p>
                )}
                <p>
                    <strong>Wallet ID:</strong> {wallet.walletId}
                </p>
                <p>
                    <strong>Wallet Name:</strong> {wallet.walletName}
                </p>
                <p>
                    <strong>Balance:</strong> ₹{wallet.balance}
                </p>
            </div>
        </div>
    );
};

export default WalletDetails;
