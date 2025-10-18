import React, { useState, useEffect, useCallback } from 'react';
import { getAllTransactions, getDashboardStats } from '../utils/api';
import { formatCurrency } from '../utils/currency';

const ReportsPage = () => {
    const [reportData, setReportData] = useState({});
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [dateRange, setDateRange] = useState({
        startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        endDate: new Date().toISOString().split('T')[0]
    });

    const fetchReportData = useCallback(async () => {
        try {
            const [statsResponse, transactionsResponse] = await Promise.all([
                getDashboardStats(),
                getAllTransactions({
                    startDate: dateRange.startDate,
                    endDate: dateRange.endDate,
                    size: 1000
                })
            ]);
            
            setReportData(statsResponse.data);
            setTransactions(transactionsResponse.data.content || []);
        } catch (error) {
            console.error('Failed to fetch report data:', error);
        } finally {
            setLoading(false);
        }
    }, [dateRange.startDate, dateRange.endDate]);

    useEffect(() => {
        fetchReportData();
    }, [fetchReportData]);

    const generateCSV = () => {
        const headers = ['Date', 'Type', 'Amount', 'From', 'To', 'Status'];
        const csvData = transactions.map(tx => [
            new Date(tx.timestamp).toLocaleDateString(),
            tx.transactionType,
            tx.amount,
            tx.sourceWallet?.user?.email || 'External',
            tx.destinationWallet?.user?.email || 'N/A',
            tx.transactionStatus
        ]);
        
        const csvContent = [headers, ...csvData]
            .map(row => row.join(','))
            .join('\n');
            
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `transactions_${dateRange.startDate}_${dateRange.endDate}.csv`;
        a.click();
    };



    if (loading) {
        return (
            <div className="loading">
                <div className="loading-spinner"></div>
                <p>Loading reports...</p>
            </div>
        );
    }

    const depositTransactions = transactions.filter(t => t.transactionType === 'DEPOSIT');
    const transferTransactions = transactions.filter(t => t.transactionType === 'TRANSFER');
    const totalDeposits = depositTransactions.reduce((sum, t) => sum + t.amount, 0);
    const totalTransfers = transferTransactions.reduce((sum, t) => sum + t.amount, 0);

    return (
        <div className="page-container fade-in">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Reports & Analytics</h1>
                    <p className="page-subtitle">Generate and download transaction reports</p>
                </div>
                <div className="page-actions">
                    <button onClick={generateCSV} className="btn btn-primary">
                        📥 Download CSV
                    </button>
                </div>
            </div>

            {/* Date Range Filter */}
            <div className="banking-card" style={{marginBottom: 'var(--space-6)'}}>
                <div className="card-header">
                    <div className="card-title">
                        <span className="card-icon">📅</span>
                        Date Range
                    </div>
                </div>
                <div className="card-body">
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr auto',
                        gap: 'var(--space-4)',
                        alignItems: 'end'
                    }}>
                        <div className="form-group">
                            <label className="form-label">From Date</label>
                            <input
                                type="date"
                                className="form-input"
                                value={dateRange.startDate}
                                onChange={(e) => setDateRange({...dateRange, startDate: e.target.value})}
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">To Date</label>
                            <input
                                type="date"
                                className="form-input"
                                value={dateRange.endDate}
                                onChange={(e) => setDateRange({...dateRange, endDate: e.target.value})}
                            />
                        </div>
                        <button onClick={fetchReportData} className="btn btn-secondary">
                            🔄 Refresh
                        </button>
                    </div>
                </div>
            </div>

            {/* Summary Stats */}
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon">👥</div>
                        <div className="stat-label">Total Users</div>
                    </div>
                    <div className="stat-value">{reportData.totalUsers || 0}</div>
                    <div className="stat-change">System wide</div>
                </div>
                
                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon">💳</div>
                        <div className="stat-label">Total Transactions</div>
                    </div>
                    <div className="stat-value">{transactions.length}</div>
                    <div className="stat-change">Selected period</div>
                </div>
                
                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon">💰</div>
                        <div className="stat-label">Total Volume</div>
                    </div>
                    <div className="stat-value">{formatCurrency(totalDeposits + totalTransfers)}</div>
                    <div className="stat-change">Selected period</div>
                </div>
                
                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon">✅</div>
                        <div className="stat-label">Success Rate</div>
                    </div>
                    <div className="stat-value">
                        {transactions.length > 0 
                            ? Math.round((transactions.filter(t => t.transactionStatus === 'SUCCESS').length / transactions.length) * 100)
                            : 0}%
                    </div>
                    <div className="stat-change positive">Excellent</div>
                </div>
            </div>

            {/* Transaction Breakdown */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 'var(--space-8)',
                marginBottom: 'var(--space-8)'
            }}>
                <div className="banking-card">
                    <div className="card-header">
                        <div className="card-title">
                            <span className="card-icon">💰</span>
                            Deposits Summary
                        </div>
                    </div>
                    <div className="card-body">
                        <div style={{textAlign: 'center'}}>
                            <div style={{
                                fontSize: 'var(--text-4xl)',
                                fontWeight: '800',
                                color: 'var(--success-600)',
                                marginBottom: 'var(--space-2)'
                            }}>
                                {depositTransactions.length}
                            </div>
                            <div style={{
                                fontSize: 'var(--text-lg)',
                                color: 'var(--gray-600)',
                                marginBottom: 'var(--space-4)'
                            }}>
                                Total Deposits
                            </div>
                            <div style={{
                                fontSize: 'var(--text-2xl)',
                                fontWeight: '700',
                                color: 'var(--success-600)'
                            }}>
                                {formatCurrency(totalDeposits)}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="banking-card">
                    <div className="card-header">
                        <div className="card-title">
                            <span className="card-icon">🔄</span>
                            Transfers Summary
                        </div>
                    </div>
                    <div className="card-body">
                        <div style={{textAlign: 'center'}}>
                            <div style={{
                                fontSize: 'var(--text-4xl)',
                                fontWeight: '800',
                                color: 'var(--primary-600)',
                                marginBottom: 'var(--space-2)'
                            }}>
                                {transferTransactions.length}
                            </div>
                            <div style={{
                                fontSize: 'var(--text-lg)',
                                color: 'var(--gray-600)',
                                marginBottom: 'var(--space-4)'
                            }}>
                                Total Transfers
                            </div>
                            <div style={{
                                fontSize: 'var(--text-2xl)',
                                fontWeight: '700',
                                color: 'var(--primary-600)'
                            }}>
                                {formatCurrency(totalTransfers)}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Detailed Table */}
            <div className="banking-card">
                <div className="card-header">
                    <div className="card-title">
                        <span className="card-icon">📊</span>
                        Transaction Details
                    </div>
                </div>
                <div className="card-body" style={{padding: 0}}>
                    {transactions.length > 0 ? (
                        <div style={{overflowX: 'auto'}}>
                            <table className="banking-table">
                                <thead>
                                    <tr>
                                        <th>Date</th>
                                        <th>Type</th>
                                        <th>Amount</th>
                                        <th>Status</th>
                                        <th>From</th>
                                        <th>To</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {transactions.slice(0, 50).map((tx) => (
                                        <tr key={tx.transactionId}>
                                            <td>
                                                {new Date(tx.timestamp).toLocaleDateString('en-US', {
                                                    month: 'short',
                                                    day: 'numeric',
                                                    year: 'numeric'
                                                })}
                                            </td>
                                            <td>
                                                <span style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: 'var(--space-2)'
                                                }}>
                                                    {tx.transactionType === 'DEPOSIT' ? '💰' : '🔄'}
                                                    {tx.transactionType}
                                                </span>
                                            </td>
                                            <td style={{
                                                fontFamily: 'JetBrains Mono, monospace',
                                                fontWeight: '600'
                                            }}>
                                                {formatCurrency(tx.amount)}
                                            </td>
                                            <td>
                                                <span className={`status-badge ${
                                                    tx.transactionStatus === 'SUCCESS' ? 'success' : 'failed'
                                                }`}>
                                                    {tx.transactionStatus}
                                                </span>
                                            </td>
                                            <td>{tx.sourceWallet?.user?.email || 'External'}</td>
                                            <td>{tx.destinationWallet?.user?.email || 'N/A'}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="empty-state">
                            <div className="empty-icon">📊</div>
                            <p className="empty-text">No transactions found for selected period</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ReportsPage;