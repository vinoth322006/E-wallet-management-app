// import React, { useEffect, useState } from "react";
// import { getTransactionHistory, getAllWallets } from "../utils/api";
// import "./TransactionHistory.css";

// const TransactionHistory = () => {
//     const [wallets, setWallets] = useState([]);
//     const [selectedWalletId, setSelectedWalletId] = useState("");
//     const [transactions, setTransactions] = useState([]);
//     const [error, setError] = useState("");

//     // 🔹 Load wallets on mount
//     useEffect(() => {
//         getAllWallets()
//             .then((data) => setWallets(data))
//             .catch(() => setError("❌ Failed to load wallets"));
//     }, []);

//     const handleCheckHistory = async () => {
//         if (!selectedWalletId) {
//             setError("Please select a wallet first");
//             setTransactions([]);
//             return;
//         }
//         setError("");
//         try {
//             const tx = await getTransactionHistory(selectedWalletId);
//             setTransactions(tx.data || tx); // depends on backend shape
//         } catch {
//             setError("❌ Failed to fetch transactions");
//         }
//     };

//     return (
//         <div className="transaction-history-container" data-testid="transaction-history">
//             <h2 className="transaction-history-title">Transaction History</h2>

//             {/* Wallet Selection */}
//             <label htmlFor="wallet-select">Choose Wallet:</label>
//             <select
//                 id="wallet-select"
//                 value={selectedWalletId}
//                 onChange={(e) => setSelectedWalletId(e.target.value)}
//             >
//                 <option value="">-- Select Wallet --</option>
//                 {wallets.map((w) => (
//                     <option key={w.walletId} value={w.walletId}>
//                         {w.walletName}
//                     </option>
//                 ))}
//             </select>

//             <button onClick={handleCheckHistory} className="check-history-btn">
//                 Check History
//             </button>

//             {/* Error */}
//             {error && <div className="error-msg">{error}</div>}

//             {/* Transactions */}
//             {transactions.length > 0 ? (
//                 <ul className="transaction-list">
//                     {transactions.map((tx) => (
//                         <li
//                             key={tx.transactionId}
//                             className="transaction-card"
//                             data-testid={`tx-${tx.transactionId}`}
//                         >
//                             <div className="transaction-type">{tx.transactionType}</div>
//                             <div className="transaction-amount">
//                                 💰 Amount: ₹{tx.amount}
//                             </div>
//                             <div className="transaction-status">
//                                 ✅ Status: {tx.status}
//                             </div>

//                             {tx.sourceWallet && (
//                                 <div className="transaction-source">
//                                     From: {tx.sourceWallet.walletName}
//                                 </div>
//                             )}

//                             {tx.destinationWallet && (
//                                 <div className="transaction-destination">
//                                     To: {tx.destinationWallet.walletName}
//                                 </div>
//                             )}

//                             <div className="transaction-time">
//                                 {new Date(tx.timestamp).toLocaleString()}
//                             </div>
//                         </li>
//                     ))}
//                 </ul>
//             ) : (
//                 !error && <p className="no-transactions">No transactions found</p>
//             )}
//         </div>
//     );
// };

// export default TransactionHistory;
import React, { useEffect, useState } from 'react';
import { getUserTransactions } from '../utils/api';
import Pagination from './Pagination';
import SortableHeader from './SortableHeader';
import './TransactionHistory.css';

const TransactionHistory = ({ walletId }) => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    
    // Pagination state
    const [currentPage, setCurrentPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [pageSize, setPageSize] = useState(10);
    
    // Sorting state
    const [sortBy, setSortBy] = useState('timestamp');
    const [sortDir, setSortDir] = useState('desc');
    
    // Filtering state
    const [typeFilter, setTypeFilter] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');

    const fetchTransactions = async () => {
        if (!walletId) {
            setTransactions([]);
            return;
        }
        
        setLoading(true);
        setError('');
        try {
            const params = {
                page: currentPage,
                size: pageSize,
                sortBy,
                sortDir,
                type: typeFilter,
                status: statusFilter,
                dateFrom,
                dateTo
            };
            const response = await getUserTransactions(params);
            setTransactions(response.data.content || response.data || []);
            setTotalPages(response.data.totalPages || 1);
        } catch (err) {
            setError('Failed to fetch transactions');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTransactions();
    }, [walletId, currentPage, pageSize, sortBy, sortDir, typeFilter, statusFilter, dateFrom, dateTo]);

    const handleSort = (field) => {
        if (sortBy === field) {
            setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
        } else {
            setSortBy(field);
            setSortDir('asc');
        }
        setCurrentPage(0);
    };

    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    return (
        <div className="transaction-history-container" data-testid="transaction-history">
            <h2 className="transaction-history-title">Transaction History</h2>

            {/* Filters */}
            <div className="transaction-filters">
                <div className="filter-row">
                    <select value={typeFilter} onChange={(e) => {setTypeFilter(e.target.value); setCurrentPage(0);}}>
                        <option value="">All Types</option>
                        <option value="DEPOSIT">Deposit</option>
                        <option value="TRANSFER">Transfer</option>
                    </select>
                    
                    <select value={statusFilter} onChange={(e) => {setStatusFilter(e.target.value); setCurrentPage(0);}}>
                        <option value="">All Status</option>
                        <option value="SUCCESS">Success</option>
                        <option value="FAILED">Failed</option>
                    </select>
                    
                    <input
                        type="date"
                        value={dateFrom}
                        onChange={(e) => {setDateFrom(e.target.value); setCurrentPage(0);}}
                        placeholder="From Date"
                    />
                    
                    <input
                        type="date"
                        value={dateTo}
                        onChange={(e) => {setDateTo(e.target.value); setCurrentPage(0);}}
                        placeholder="To Date"
                    />
                    
                    <select value={pageSize} onChange={(e) => {setPageSize(Number(e.target.value)); setCurrentPage(0);}}>
                        <option value={5}>5 per page</option>
                        <option value={10}>10 per page</option>
                        <option value={20}>20 per page</option>
                    </select>
                </div>
            </div>

            {error && <div className="error-message">{error}</div>}
            {loading && <div className="loading">Loading...</div>}

            {!loading && walletId && transactions.length > 0 ? (
                <>
                    <div className="table-responsive">
                        <table className="transaction-table">
                            <thead>
                                <tr>
                                    <SortableHeader field="timestamp" currentSort={sortBy} currentDir={sortDir} onSort={handleSort}>
                                        Date
                                    </SortableHeader>
                                    <SortableHeader field="transactionType" currentSort={sortBy} currentDir={sortDir} onSort={handleSort}>
                                        Type
                                    </SortableHeader>
                                    <SortableHeader field="amount" currentSort={sortBy} currentDir={sortDir} onSort={handleSort}>
                                        Amount
                                    </SortableHeader>
                                    <SortableHeader field="sourceUserName" currentSort={sortBy} currentDir={sortDir} onSort={handleSort}>
                                        From Account
                                    </SortableHeader>
                                    <SortableHeader field="destinationUserName" currentSort={sortBy} currentDir={sortDir} onSort={handleSort}>
                                        To Account
                                    </SortableHeader>
                                    <th>Description</th>
                                    <SortableHeader field="transactionStatus" currentSort={sortBy} currentDir={sortDir} onSort={handleSort}>
                                        Status
                                    </SortableHeader>
                                </tr>
                            </thead>
                            <tbody>
                                {transactions.map((tx) => {
                                    const formatAccountNumber = (accountNumber) => {
                                        if (!accountNumber) return 'N/A';
                                        return `****${accountNumber.slice(-4)}`;
                                    };
                                    
                                    const getTransactionDescription = (tx) => {
                                        if (tx.transactionType === 'DEPOSIT') {
                                            return 'Wallet Top-up';
                                        } else if (tx.transactionType === 'TRANSFER') {
                                            if (tx.sourceUserName && tx.destinationUserName) {
                                                return `Transfer from ${tx.sourceUserName} to ${tx.destinationUserName}`;
                                            }
                                            return 'Money Transfer';
                                        }
                                        return tx.transactionType;
                                    };
                                    
                                    return (
                                        <tr key={tx.transactionId} data-testid={`tx-${tx.transactionId}`}>
                                            <td>{new Date(tx.timestamp).toLocaleString()}</td>
                                            <td>
                                                <span className={`type-badge ${tx.transactionType?.toLowerCase()}`}>
                                                    {tx.transactionType === 'DEPOSIT' ? '💰 Deposit' : '🔄 Transfer'}
                                                </span>
                                            </td>
                                            <td className="amount-cell">
                                                <strong>${tx.amount}</strong>
                                            </td>
                                            <td>
                                                {tx.sourceAccountNumber ? (
                                                    <div className="account-info">
                                                        <div className="account-number">{formatAccountNumber(tx.sourceAccountNumber)}</div>
                                                        <div className="account-name">{tx.sourceUserName}</div>
                                                    </div>
                                                ) : (
                                                    <span className="external-source">External</span>
                                                )}
                                            </td>
                                            <td>
                                                {tx.destinationAccountNumber ? (
                                                    <div className="account-info">
                                                        <div className="account-number">{formatAccountNumber(tx.destinationAccountNumber)}</div>
                                                        <div className="account-name">{tx.destinationUserName}</div>
                                                    </div>
                                                ) : (
                                                    <span className="external-destination">N/A</span>
                                                )}
                                            </td>
                                            <td className="description-cell">
                                                {getTransactionDescription(tx)}
                                            </td>
                                            <td>
                                                <span className={`status-badge ${tx.transactionStatus?.toLowerCase()}`}>
                                                    {tx.transactionStatus === 'SUCCESS' ? '✅ Success' : '❌ Failed'}
                                                </span>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                    
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={handlePageChange}
                        showFirstLast={true}
                        showPageNumbers={true}
                        maxPageNumbers={5}
                    />
                </>
            ) : (
                !loading && <p className="no-transactions">No transactions found</p>
            )}
        </div>
    );
};

export default TransactionHistory;

