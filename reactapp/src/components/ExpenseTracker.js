import React, { useState, useEffect } from 'react';
import { getUserTransactions } from '../utils/api';
import { formatCurrency } from '../utils/currency';

const formatCompactCurrency = (amount) => {
    if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)}Cr`;
    if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`;
    if (amount >= 1000) return `₹${(amount / 1000).toFixed(1)}K`;
    return formatCurrency(amount);
};

const ExpenseTracker = () => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');
    const [dateRange, setDateRange] = useState({
        startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        endDate: new Date().toISOString().split('T')[0]
    });

    useEffect(() => {
        fetchTransactions();
    }, [dateRange]);

    const fetchTransactions = async () => {
        try {
            const response = await getUserTransactions({
                dateFrom: dateRange.startDate,
                dateTo: dateRange.endDate,
                size: 100
            });
            setTransactions(response.data.content || []);
        } catch (error) {
            console.error('Error fetching transactions:', error);
        } finally {
            setLoading(false);
        }
    };

    const getExpenseData = () => {
        const expenses = transactions.filter(t => t.transactionType === 'TRANSFER');
        const totalExpenses = expenses.reduce((sum, t) => sum + t.amount, 0);
        const thisMonth = expenses.filter(t => {
            const txDate = new Date(t.timestamp);
            const now = new Date();
            return txDate.getMonth() === now.getMonth() && txDate.getFullYear() === now.getFullYear();
        });
        const monthlyTotal = thisMonth.reduce((sum, t) => sum + t.amount, 0);
        
        return { expenses, totalExpenses, monthlyTotal };
    };

    const { expenses, totalExpenses, monthlyTotal } = getExpenseData();

    if (loading) {
        return (
            <div className="loading">
                <div className="loading-spinner"></div>
                <p>Loading expenses...</p>
            </div>
        );
    }

    return (
        <div className="page-container fade-in">
            <div className="page-header">
                <div>
                    <h1 className="page-title">💰 Expense Tracker</h1>
                    <p className="page-subtitle">Track your spending and transfers</p>
                </div>
            </div>

            {/* Date Range Filter */}
            <div className="banking-card" style={{marginBottom: '24px'}}>
                <div className="card-header">
                    <div className="card-title">
                        <span className="card-icon">📅</span>
                        Date Range
                    </div>
                </div>
                <div className="card-body">
                    <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '16px', alignItems: 'end'}}>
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
                        <button onClick={fetchTransactions} className="btn btn-secondary">
                            🔄 Refresh
                        </button>
                    </div>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="stats-grid" style={{gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px'}}>
                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon">💸</div>
                        <div className="stat-label">Total Expenses</div>
                    </div>
                    <div className="stat-value" style={{fontSize: '1.8rem', lineHeight: '1.2', minHeight: '2.2rem'}}>{formatCompactCurrency(totalExpenses)}</div>
                    <div className="stat-change">All time</div>
                </div>
                
                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon">📅</div>
                        <div className="stat-label">This Month</div>
                    </div>
                    <div className="stat-value" style={{fontSize: '1.8rem', lineHeight: '1.2', minHeight: '2.2rem'}}>{formatCompactCurrency(monthlyTotal)}</div>
                    <div className="stat-change">Current month</div>
                </div>
                
                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon">📊</div>
                        <div className="stat-label">Transactions</div>
                    </div>
                    <div className="stat-value" style={{fontSize: '1.8rem', lineHeight: '1.2', minHeight: '2.2rem'}}>{expenses.length}</div>
                    <div className="stat-change">Total count</div>
                </div>
                
                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon">💳</div>
                        <div className="stat-label">Average</div>
                    </div>
                    <div className="stat-value" style={{fontSize: '1.8rem', lineHeight: '1.2', minHeight: '2.2rem'}}>
                        {expenses.length > 0 ? formatCompactCurrency(totalExpenses / expenses.length) : formatCompactCurrency(0)}
                    </div>
                    <div className="stat-change">Per transaction</div>
                </div>
            </div>

            {/* Expense Breakdown */}
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '24px', marginBottom: '24px'}}>
                <div className="banking-card">
                    <div className="card-header">
                        <div className="card-title">
                            <span className="card-icon">🥧</span>
                            Expense Breakdown
                        </div>
                    </div>
                    <div className="card-body">
                        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px'}}>
                            <div style={{
                                width: '120px',
                                height: '120px',
                                borderRadius: '50%',
                                background: `conic-gradient(
                                    #22c55e 0deg ${(monthlyTotal / (monthlyTotal + (50000 - monthlyTotal))) * 360}deg,
                                    #e5e7eb ${(monthlyTotal / (monthlyTotal + (50000 - monthlyTotal))) * 360}deg 360deg
                                )`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                position: 'relative'
                            }}>
                                <div style={{
                                    width: '80px',
                                    height: '80px',
                                    background: 'white',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    flexDirection: 'column'
                                }}>
                                    <div style={{fontSize: '16px', fontWeight: '800', color: '#22c55e'}}>
                                        {((monthlyTotal / 50000) * 100).toFixed(0)}%
                                    </div>
                                    <div style={{fontSize: '10px', color: '#666'}}>Used</div>
                                </div>
                            </div>
                            <div style={{display: 'flex', flexDirection: 'column', gap: '8px', width: '100%'}}>
                                <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                                    <div style={{width: '12px', height: '12px', background: '#22c55e', borderRadius: '50%'}}></div>
                                    <span style={{fontSize: '14px'}}>Spent: {formatCompactCurrency(monthlyTotal)}</span>
                                </div>
                                <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                                    <div style={{width: '12px', height: '12px', background: '#e5e7eb', borderRadius: '50%'}}></div>
                                    <span style={{fontSize: '14px'}}>Remaining: {formatCompactCurrency(50000 - monthlyTotal)}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="banking-card">
                    <div className="card-header">
                        <div className="card-title">
                            <span className="card-icon">📈</span>
                            Spending Analysis
                        </div>
                    </div>
                    <div className="card-body">
                        <div style={{display: 'flex', flexDirection: 'column', gap: '16px'}}>
                            <div style={{display: 'flex', justifyContent: 'space-between'}}>
                                <span>Daily Average:</span>
                                <span style={{fontWeight: '600'}}>
                                    {formatCurrency(monthlyTotal / new Date().getDate())}
                                </span>
                            </div>
                            <div style={{display: 'flex', justifyContent: 'space-between'}}>
                                <span>Largest Transaction:</span>
                                <span style={{fontWeight: '600'}}>
                                    {expenses.length > 0 ? formatCurrency(Math.max(...expenses.map(e => e.amount))) : formatCurrency(0)}
                                </span>
                            </div>
                            <div style={{display: 'flex', justifyContent: 'space-between'}}>
                                <span>Smallest Transaction:</span>
                                <span style={{fontWeight: '600'}}>
                                    {expenses.length > 0 ? formatCurrency(Math.min(...expenses.map(e => e.amount))) : formatCurrency(0)}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="banking-card">
                    <div className="card-header">
                        <div className="card-title">
                            <span className="card-icon">🎯</span>
                            Spending Goals
                        </div>
                    </div>
                    <div className="card-body">
                        <div style={{display: 'flex', flexDirection: 'column', gap: '16px'}}>
                            <div>
                                <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '8px'}}>
                                    <span>Monthly Budget</span>
                                    <span>₹50,000</span>
                                </div>
                                <div style={{width: '100%', height: '20px', background: '#e5e7eb', borderRadius: '10px', overflow: 'hidden'}}>
                                    <div style={{
                                        width: `${Math.min((monthlyTotal / 50000) * 100, 100)}%`, 
                                        height: '100%', 
                                        background: monthlyTotal > 50000 ? '#ef4444' : monthlyTotal > 40000 ? '#f59e0b' : '#22c55e'
                                    }}></div>
                                </div>
                                <div style={{fontSize: '12px', color: '#666', marginTop: '4px'}}>
                                    {((monthlyTotal / 50000) * 100).toFixed(1)}% of budget used
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Expenses */}
            <div className="banking-card">
                <div className="card-header">
                    <div className="card-title">
                        <span className="card-icon">📋</span>
                        Recent Expenses
                    </div>
                </div>
                <div className="card-body" style={{padding: 0}}>
                    {expenses.length > 0 ? (
                        <div style={{overflowX: 'auto'}}>
                            <table className="banking-table">
                                <thead>
                                    <tr>
                                        <th>Date</th>
                                        <th>Amount</th>
                                        <th>To</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {expenses.slice(0, 10).map((expense) => (
                                        <tr key={expense.transactionId}>
                                            <td>
                                                {new Date(expense.timestamp).toLocaleDateString('en-US', {
                                                    month: 'short',
                                                    day: 'numeric',
                                                    year: 'numeric'
                                                })}
                                            </td>
                                            <td style={{
                                                fontFamily: 'JetBrains Mono, monospace',
                                                fontWeight: '600',
                                                color: '#ef4444'
                                            }}>
                                                -{formatCurrency(expense.amount)}
                                            </td>
                                            <td>{expense.destinationUserName || 'Unknown'}</td>
                                            <td>
                                                <span className={`status-badge ${
                                                    expense.transactionStatus === 'SUCCESS' ? 'success' : 'failed'
                                                }`}>
                                                    {expense.transactionStatus}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="empty-state">
                            <div className="empty-icon">💸</div>
                            <p className="empty-text">No expenses found</p>
                            <p style={{fontSize: '14px', color: '#666', marginTop: '8px'}}>
                                Start making transfers to track your expenses
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ExpenseTracker;