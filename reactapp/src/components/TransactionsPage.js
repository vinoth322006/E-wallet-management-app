import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getUserTransactions, getAllTransactions } from '../utils/api';
import SortableHeader from './SortableHeader';
import { formatCurrency } from '../utils/currency';
import './TransactionPagination.css';

const TransactionsPage = () => {
    const { user } = useAuth();

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    
    const [allTransactions, setAllTransactions] = useState([]);
    const [currentPage, setCurrentPage] = useState(0);
    const [pageSize, setPageSize] = useState(5);
    const [transactionType, setTransactionType] = useState('');
    const [transactionSearch, setTransactionSearch] = useState('');
    const [sortBy, setSortBy] = useState('timestamp');
    const [sortDir, setSortDir] = useState('desc');
    const [statusFilter, setStatusFilter] = useState('');
    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');

    // Fetch all transactions once
    useEffect(() => {
        fetchAllTransactions();
    }, []);

    // Filter and paginate when filters change
    const filteredTransactions = React.useMemo(() => {
        let filtered = [...allTransactions];
        
        if (transactionType) {
            filtered = filtered.filter(tx => tx.transactionType === transactionType);
        }
        if (statusFilter) {
            filtered = filtered.filter(tx => tx.transactionStatus === statusFilter);
        }
        if (dateFrom) {
            filtered = filtered.filter(tx => new Date(tx.timestamp) >= new Date(dateFrom));
        }
        if (dateTo) {
            filtered = filtered.filter(tx => new Date(tx.timestamp) <= new Date(dateTo));
        }
        if (transactionSearch && user.role === 'ADMIN') {
            filtered = filtered.filter(tx => 
                tx.sourceUserName?.toLowerCase().includes(transactionSearch.toLowerCase()) ||
                tx.destinationUserName?.toLowerCase().includes(transactionSearch.toLowerCase())
            );
        }
        
        // Sort
        filtered.sort((a, b) => {
            let aVal = a[sortBy];
            let bVal = b[sortBy];
            if (sortBy === 'timestamp') {
                aVal = new Date(aVal);
                bVal = new Date(bVal);
            }
            if (sortDir === 'desc') {
                return bVal > aVal ? 1 : -1;
            }
            return aVal > bVal ? 1 : -1;
        });
        
        return filtered;
    }, [allTransactions, transactionType, statusFilter, dateFrom, dateTo, transactionSearch, sortBy, sortDir, user.role]);

    const totalPages = Math.ceil(filteredTransactions.length / pageSize);
    const paginatedTransactions = filteredTransactions.slice(currentPage * pageSize, (currentPage + 1) * pageSize);

    // Reset page when filters change
    useEffect(() => {
        setCurrentPage(0);
    }, [transactionType, statusFilter, dateFrom, dateTo, transactionSearch, pageSize]);

    const fetchAllTransactions = async () => {
        setLoading(true);
        try {
            const params = {
                page: 0,
                size: 1000, // Get all transactions
                sortBy: 'timestamp',
                sortDir: 'desc'
            };
            
            const response = user.role === 'ADMIN' 
                ? await getAllTransactions(params)
                : await getUserTransactions(params);
            
            const data = response.data.content || response.data || [];
            setAllTransactions(data);
            setError('');
        } catch (error) {
            setError('Failed to fetch transactions');
            setAllTransactions([]);
        } finally {
            setLoading(false);
        }
    };



    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const formatAccountNumber = (accountNumber) => {
        if (!accountNumber) return 'N/A';
        return `****${accountNumber.slice(-4)}`;
    };

    const getTransactionDescription = (tx) => {
        if (tx.transactionType === 'DEPOSIT') {
            return 'Wallet Top-up';
        } else if (tx.transactionType === 'TRANSFER') {
            if (tx.sourceUserName && tx.destinationUserName) {
                return `${tx.sourceUserName} → ${tx.destinationUserName}`;
            }
            return 'Money Transfer';
        }
        return tx.transactionType;
    };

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
        if (page >= 0 && page < totalPages) {
            setCurrentPage(page);
        }
    };

    const resetFilters = () => {
        setTransactionType('');
        setTransactionSearch('');
        setStatusFilter('');
        setDateFrom('');
        setDateTo('');
        setSortBy('timestamp');
        setSortDir('desc');
        setCurrentPage(0);
    };

    if (loading) {
        return (
            <div className="loading">
                <div className="loading-spinner"></div>
                <p>Loading transactions...</p>
            </div>
        );
    }

    return (
        <div className="page-container fade-in" style={{maxHeight: '100vh', overflowY: 'auto', paddingBottom: '40px'}}>

            <div className="page-header">
                <div>
                    <h1 className="page-title">Transaction History</h1>
                    <p className="page-subtitle">
                        {user.role === 'ADMIN' ? 'Monitor all system transactions' : 'View your transaction history'}
                    </p>
                </div>
                <div className="page-actions">
                    <button 
                        onClick={() => window.print()}
                        className="btn btn-secondary"
                    >
                        📄 Export
                    </button>
                </div>
            </div>

            {error && <div className="alert alert-error">{error}</div>}

            {/* Transaction Stats */}
            <div className="stats-grid" style={{marginBottom: 'var(--space-8)'}}>
                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon">📊</div>
                        <div className="stat-label">Total Transactions</div>
                    </div>
                    <div className="stat-value">{filteredTransactions.length}</div>
                    <div className="stat-change">
                        {paginatedTransactions.length} on current page
                    </div>
                </div>
                
                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon">💰</div>
                        <div className="stat-label">Total Volume</div>
                    </div>
                    <div className="stat-value">
                        {formatCurrency(
                            paginatedTransactions.reduce((sum, tx) => sum + tx.amount, 0)
                        )}
                    </div>
                    <div className="stat-change">
                        Current page
                    </div>
                </div>
                
                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon">✅</div>
                        <div className="stat-label">Success Rate</div>
                    </div>
                    <div className="stat-value">
                        {paginatedTransactions.length > 0 
                            ? Math.round((paginatedTransactions.filter(tx => tx.transactionStatus === 'SUCCESS').length / paginatedTransactions.length) * 100)
                            : 0}%
                    </div>
                    <div className="stat-change positive">
                        ✓ Excellent
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="banking-card" style={{marginBottom: 'var(--space-6)'}}>
                <div className="card-header">
                    <div className="card-title">
                        <span className="card-icon">🔍</span>
                        Filters
                    </div>
                </div>
                <div className="card-body">
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: 'var(--space-4)',
                        marginBottom: 'var(--space-4)'
                    }}>
                        <div className="form-group">
                            <label className="form-label">Transaction Type</label>
                            <select
                                className="form-input"
                                value={transactionType}
                                onChange={(e) => {
                                    setTransactionType(e.target.value);
                                    setCurrentPage(0);
                                }}
                            >
                                <option value="">All Types</option>
                                <option value="DEPOSIT">💰 Deposits</option>
                                <option value="TRANSFER">🔄 Transfers</option>
                            </select>
                        </div>
                        
                        <div className="form-group">
                            <label className="form-label">Status</label>
                            <select
                                className="form-input"
                                value={statusFilter}
                                onChange={(e) => {
                                    setStatusFilter(e.target.value);
                                    setCurrentPage(0);
                                }}
                            >
                                <option value="">All Status</option>
                                <option value="SUCCESS">✅ Success</option>
                                <option value="FAILED">❌ Failed</option>
                            </select>
                        </div>
                        
                        <div className="form-group">
                            <label className="form-label">From Date</label>
                            <input
                                type="date"
                                className="form-input"
                                value={dateFrom}
                                onChange={(e) => {
                                    setDateFrom(e.target.value);
                                    setCurrentPage(0);
                                }}
                            />
                        </div>
                        
                        <div className="form-group">
                            <label className="form-label">To Date</label>
                            <input
                                type="date"
                                className="form-input"
                                value={dateTo}
                                onChange={(e) => {
                                    setDateTo(e.target.value);
                                    setCurrentPage(0);
                                }}
                            />
                        </div>
                        
                        <div className="form-group">
                            <label className="form-label">Page Size</label>
                            <select
                                className="form-input"
                                value={pageSize}
                                onChange={(e) => {
                                    setPageSize(Number(e.target.value));
                                    setCurrentPage(0);
                                }}
                            >
                                <option value={5}>5 per page</option>
                                <option value={10}>10 per page</option>
                                <option value={15}>15 per page</option>
                                <option value={25}>25 per page</option>
                            </select>
                        </div>
                        
                        {user.role === 'ADMIN' && (
                            <div className="form-group">
                                <label className="form-label">Search Users</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    placeholder="Search by username..."
                                    value={transactionSearch}
                                    onChange={(e) => {
                                        setTransactionSearch(e.target.value);
                                        setCurrentPage(0);
                                    }}
                                />
                            </div>
                        )}
                    </div>
                    
                    <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'flex-end' }}>
                        <button 
                            className="btn btn-secondary btn-sm"
                            onClick={resetFilters}
                        >
                            🔄 Reset All
                        </button>
                        <button 
                            className="btn btn-primary btn-sm"
                            onClick={() => {
                                setCurrentPage(0);
                                fetchAllTransactions();
                            }}
                        >
                            🔍 Refresh
                        </button>
                    </div>
                </div>
            </div>

            {/* Transactions Table */}
            <div className="banking-card" style={{marginBottom: '20px'}}>
                <div className="card-header">
                    <div className="card-title">
                        <span className="card-icon">📋</span>
                        {user.role === 'ADMIN' ? 'All Transactions' : 'My Transactions'}
                    </div>
                    <div style={{
                        fontSize: 'var(--text-sm)',
                        color: 'var(--gray-600)'
                    }}>
                        Page {currentPage + 1} of {Math.max(1, totalPages)} • {filteredTransactions.length} total
                    </div>
                </div>
                <div className="card-body" style={{padding: 0, maxHeight: '60vh', overflowY: 'auto'}}>
                    <div style={{overflowX: 'auto', minHeight: '200px'}}>
                    {paginatedTransactions.length > 0 ? (
                                <table className="banking-table">
                                    <thead>
                                        <tr>
                                            {user.role === 'ADMIN' && (
                                                <SortableHeader 
                                                    field="transactionId" 
                                                    currentSort={sortBy} 
                                                    currentDir={sortDir} 
                                                    onSort={handleSort}
                                                >
                                                    ID
                                                </SortableHeader>
                                            )}
                                            <SortableHeader 
                                                field="timestamp" 
                                                currentSort={sortBy} 
                                                currentDir={sortDir} 
                                                onSort={handleSort}
                                            >
                                                Date & Time
                                            </SortableHeader>
                                            <SortableHeader 
                                                field="transactionType" 
                                                currentSort={sortBy} 
                                                currentDir={sortDir} 
                                                onSort={handleSort}
                                            >
                                                Type
                                            </SortableHeader>
                                            <SortableHeader 
                                                field="amount" 
                                                currentSort={sortBy} 
                                                currentDir={sortDir} 
                                                onSort={handleSort}
                                            >
                                                Amount
                                            </SortableHeader>
                                            <SortableHeader 
                                                field="sourceUserName" 
                                                currentSort={sortBy} 
                                                currentDir={sortDir} 
                                                onSort={handleSort}
                                            >
                                                From
                                            </SortableHeader>
                                            <SortableHeader 
                                                field="destinationUserName" 
                                                currentSort={sortBy} 
                                                currentDir={sortDir} 
                                                onSort={handleSort}
                                            >
                                                To
                                            </SortableHeader>
                                            <th>Description</th>
                                            <SortableHeader 
                                                field="transactionStatus" 
                                                currentSort={sortBy} 
                                                currentDir={sortDir} 
                                                onSort={handleSort}
                                            >
                                                Status
                                            </SortableHeader>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {paginatedTransactions.map((transaction) => (
                                            <tr key={transaction.transactionId}>
                                                {user.role === 'ADMIN' && (
                                                    <td>
                                                        <span className="text-monospace">
                                                            #{transaction.transactionId}
                                                        </span>
                                                    </td>
                                                )}
                                                <td>
                                                    <div style={{
                                                        fontSize: 'var(--text-sm)',
                                                        fontWeight: '600',
                                                        marginBottom: 'var(--space-1)'
                                                    }}>
                                                        {formatDate(transaction.timestamp)}
                                                    </div>
                                                </td>
                                                <td>
                                                    <div style={{
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        gap: 'var(--space-2)'
                                                    }}>
                                                        <span style={{fontSize: 'var(--text-lg)'}}>
                                                            {transaction.transactionType === 'DEPOSIT' ? '💰' : '🔄'}
                                                        </span>
                                                        <span style={{
                                                            fontSize: 'var(--text-sm)',
                                                            fontWeight: '600',
                                                            textTransform: 'capitalize'
                                                        }}>
                                                            {transaction.transactionType.toLowerCase()}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td>
                                                    <div style={{
                                                        fontSize: 'var(--text-lg)',
                                                        fontWeight: '700',
                                                        fontFamily: 'JetBrains Mono, monospace',
                                                        color: transaction.transactionType === 'DEPOSIT' 
                                                            ? 'var(--success-600)' 
                                                            : 'var(--primary-600)'
                                                    }}>
                                                        {formatCurrency(transaction.amount)}
                                                    </div>
                                                </td>
                                                <td>
                                                    {transaction.sourceAccountNumber ? (
                                                        <div>
                                                            <div style={{
                                                                fontFamily: 'JetBrains Mono, monospace',
                                                                fontSize: 'var(--text-sm)',
                                                                fontWeight: '600',
                                                                marginBottom: 'var(--space-1)'
                                                            }}>
                                                                {formatAccountNumber(transaction.sourceAccountNumber)}
                                                            </div>
                                                            <div style={{
                                                                fontSize: 'var(--text-xs)',
                                                                color: 'var(--gray-600)'
                                                            }}>
                                                                {transaction.sourceUserName}
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        <span style={{
                                                            color: 'var(--gray-500)',
                                                            fontSize: 'var(--text-sm)'
                                                        }}>
                                                            External
                                                        </span>
                                                    )}
                                                </td>
                                                <td>
                                                    {transaction.destinationAccountNumber ? (
                                                        <div>
                                                            <div style={{
                                                                fontFamily: 'JetBrains Mono, monospace',
                                                                fontSize: 'var(--text-sm)',
                                                                fontWeight: '600',
                                                                marginBottom: 'var(--space-1)'
                                                            }}>
                                                                {formatAccountNumber(transaction.destinationAccountNumber)}
                                                            </div>
                                                            <div style={{
                                                                fontSize: 'var(--text-xs)',
                                                                color: 'var(--gray-600)'
                                                            }}>
                                                                {transaction.destinationUserName}
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        <span style={{
                                                            color: 'var(--gray-500)',
                                                            fontSize: 'var(--text-sm)'
                                                        }}>
                                                            N/A
                                                        </span>
                                                    )}
                                                </td>
                                                <td>
                                                    <div style={{
                                                        fontSize: 'var(--text-sm)',
                                                        color: 'var(--gray-700)'
                                                    }}>
                                                        {getTransactionDescription(transaction)}
                                                    </div>
                                                </td>
                                                <td>
                                                    <span className={`status-badge ${
                                                        transaction.transactionStatus === 'SUCCESS' ? 'success' : 'failed'
                                                    }`}>
                                                        {transaction.transactionStatus === 'SUCCESS' ? '✅ Success' : '❌ Failed'}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                    ) : (
                        <div className="empty-state">
                            <div className="empty-icon">📝</div>
                            <p className="empty-text">No transactions found</p>
                            <p style={{
                                fontSize: 'var(--text-sm)',
                                color: 'var(--gray-600)',
                                marginTop: 'var(--space-2)'
                            }}>
                                {transactionType || transactionSearch || statusFilter || dateFrom || dateTo
                                    ? 'Try adjusting your filters or search criteria' 
                                    : 'Start by making your first transaction'
                                }
                            </p>
                        </div>
                    )}
                    </div>
                    
                    {/* Simple Pagination UI */}
                    {totalPages > 1 && (
                        <div style={{
                            padding: '16px',
                            borderTop: '1px solid #ddd',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            gap: '8px'
                        }}>
                            <button
                                onClick={() => handlePageChange(currentPage - 1)}
                                disabled={currentPage === 0}
                                style={{
                                    padding: '8px 16px',
                                    border: '1px solid #ddd',
                                    background: currentPage === 0 ? '#f5f5f5' : 'white',
                                    color: currentPage === 0 ? '#999' : '#333',
                                    cursor: currentPage === 0 ? 'not-allowed' : 'pointer',
                                    borderRadius: '4px'
                                }}
                            >
                                Prev
                            </button>
                            
                            {Array.from({ length: totalPages }, (_, i) => (
                                <button
                                    key={i}
                                    onClick={() => handlePageChange(i)}
                                    style={{
                                        padding: '8px 12px',
                                        border: '1px solid #ddd',
                                        background: i === currentPage ? '#007bff' : 'white',
                                        color: i === currentPage ? 'white' : '#333',
                                        cursor: 'pointer',
                                        borderRadius: '4px',
                                        minWidth: '40px'
                                    }}
                                >
                                    {i + 1}
                                </button>
                            ))}
                            
                            <button
                                onClick={() => handlePageChange(currentPage + 1)}
                                disabled={currentPage >= totalPages - 1}
                                style={{
                                    padding: '8px 16px',
                                    border: '1px solid #ddd',
                                    background: currentPage >= totalPages - 1 ? '#f5f5f5' : 'white',
                                    color: currentPage >= totalPages - 1 ? '#999' : '#333',
                                    cursor: currentPage >= totalPages - 1 ? 'not-allowed' : 'pointer',
                                    borderRadius: '4px'
                                }}
                            >
                                Next
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TransactionsPage;