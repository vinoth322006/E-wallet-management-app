import React, { useEffect, useState } from "react";
import { getAllWallets } from "../utils/api";
import WalletDetails from "./WalletDetails";

const WalletList = () => {
    const [wallets, setWallets] = useState([]);
    const [selectedWalletId, setSelectedWalletId] = useState(null);

    useEffect(() => {
        getAllWallets()
            .then((res) => setWallets(res))
            .catch((err) => console.error("Error fetching wallets:", err));
    }, []);

    return (
        <div className="wallets-container">
            <div className="wallets-list">
                <h2>Wallets</h2>
                {wallets.map((wallet) => (
                    <div
                        key={wallet.walletId}
                        className={`wallet-row ${selectedWalletId === wallet.walletId ? "active" : ""}`}
                        onClick={() => setSelectedWalletId(wallet.walletId)}
                    >
                        <p>{wallet.walletName} (₹{wallet.balance})</p>
                    </div>
                ))}
            </div>

            {/* Show details by fetching via getWalletById */}
            <div className="wallet-details">
                <WalletDetails walletId={selectedWalletId} />
            </div>
        </div>
    );
};

export default WalletList;
