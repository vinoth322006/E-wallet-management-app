import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getWallet, getUserTransactions, setTransactionPin, getUserProfile } from '../utils/api';
import { useNavigate } from 'react-router-dom';
import { formatCurrency, CURRENCY_CONFIG } from '../utils/currency';
import SetPinModal from './SetPinModal';

const UserDashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [wallet, setWallet] = useState(null);
    const [recentTransactions, setRecentTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showPinModal, setShowPinModal] = useState(false);

    useEffect(() => {
        fetchWallet();
        fetchRecentTransactions();
        checkPinStatus();
    }, []);
    
    const checkPinStatus = async () => {
        try {
            const response = await getUserProfile();
            if (!response.data.hasPinSet) {
                setShowPinModal(true);
            }
        } catch (error) {
            console.error('Error checking PIN status:', error);
        }
    };
    
    const handlePinSet = async (pin) => {
        await setTransactionPin(pin);
        setShowPinModal(false);
    };

    const fetchWallet = async () => {
        try {
            const response = await getWallet();
            setWallet(response.data);
        } catch (error) {
            setError('Failed to fetch wallet data');
        } finally {
            setLoading(false);
        }
    };

    const fetchRecentTransactions = async () => {
        try {
            const params = {
                page: 0,
                size: 5,
                sortBy: 'timestamp',
                sortDir: 'desc'
            };
            
            const response = await getUserTransactions(params);
            setRecentTransactions(response.data.content);
        } catch (error) {
            console.error('Failed to fetch recent transactions');
        }
    };



    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    if (loading) {
        return (
            <div className="loading">
                <div className="loading-spinner"></div>
                <p>Loading your dashboard...</p>
            </div>
        );
    }

    return (
        <div className="page-container fade-in">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Dashboard</h1>
                    <p className="page-subtitle">Welcome back, {user.username}!</p>
                </div>
                <div className="page-actions">
                    <button 
                        onClick={() => navigate('/wallet/topup')}
                        className="btn btn-primary"
                    >
                        💰 Top Up
                    </button>
                    <button 
                        onClick={() => navigate('/wallet/transfer')}
                        className="btn btn-secondary"
                    >
                        🔄 Transfer
                    </button>
                </div>
            </div>

            {error && <div className="alert alert-error">{error}</div>}

            {/* Animated Account Card */}
            <div className="account-card-container">
                <div className="account-card">
                    <div className="card-background"></div>
                    <div className="card-content">
                        <div className="card-header-info">
                            <div className="bank-name">E-Wallet Pro</div>
                            <div className="card-type">Digital Account</div>
                        </div>
                        <div className="account-number">
                            {user?.accountNumber || '1234 5678 9012 3456'}
                        </div>
                        <div className="card-footer-info">
                            <div className="account-holder">
                                <div className="label">Account Holder</div>
                                <div className="name">{user?.username || 'User Name'}</div>
                            </div>
                            <div className="balance-info">
                                <div className="label">Status</div>
                                <div className="amount">ACTIVE</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Balance Display */}
            <div className="balance-display">
                <div className="balance-label">Total Balance</div>
                <div className="balance-amount">{wallet ? formatCurrency(wallet.balance) : `${CURRENCY_CONFIG.symbol}0.00`}</div>
            </div>

            {/* Stats Grid */}
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon">💰</div>
                        <div className="stat-label">Available Balance</div>
                    </div>
                    <div className="stat-value">{wallet ? formatCurrency(wallet.balance) : `${CURRENCY_CONFIG.symbol}0.00`}</div>
                    <div className="stat-change positive">
                        ↑ Ready to use
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon">📈</div>
                        <div className="stat-label">Recent Transactions</div>
                    </div>
                    <div className="stat-value">{recentTransactions.length}</div>
                    <div className="stat-change">
                        Last 30 days
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon">🔒</div>
                        <div className="stat-label">Account Status</div>
                    </div>
                    <div className="stat-value" style={{fontSize: '1.5rem', color: 'var(--success-600)'}}>Active</div>
                    <div className="stat-change positive">
                        ✓ Verified
                    </div>
                </div>
            </div>

            {/* Action Grid */}
            <div className="action-grid">
                <div className="action-card" onClick={() => navigate('/wallet')}>
                    <div className="action-icon">💳</div>
                    <div className="action-title">Manage Wallet</div>
                    <div className="action-description">View balance, add funds, and manage your digital wallet</div>
                </div>
                <div className="action-card" onClick={() => navigate('/wallet/transfer')}>
                    <div className="action-icon">🔄</div>
                    <div className="action-title">Send Money</div>
                    <div className="action-description">Transfer funds to other users instantly and securely</div>
                </div>
                <div className="action-card" onClick={() => navigate('/transactions')}>
                    <div className="action-icon">📈</div>
                    <div className="action-title">Transaction History</div>
                    <div className="action-description">View all your transactions and account activity</div>
                </div>
            </div>

            {/* Recent Activity */}
            <div className="banking-card">
                <div className="card-header">
                    <div className="card-title">
                        <span className="card-icon">🕰️</span>
                        Recent Activity
                    </div>
                    <button 
                        onClick={() => navigate('/transactions')}
                        className="btn btn-sm btn-secondary"
                    >
                        View All
                    </button>
                </div>
                <div className="card-body">
                    {recentTransactions.length > 0 ? (
                        <div className="transaction-list">
                            {recentTransactions.slice(0, 5).map((transaction) => (
                                <div key={transaction.transactionId} className="transaction-card">
                                    <div className="transaction-header">
                                        <div className={`transaction-icon ${transaction.transactionType.toLowerCase()}`}>
                                            {transaction.transactionType === 'DEPOSIT' ? '💰' : '🔄'}
                                        </div>
                                        <div className="transaction-details">
                                            <div className="transaction-type">
                                                {transaction.transactionType === 'DEPOSIT' ? 'Wallet Top-up' : 'Money Transfer'}
                                            </div>
                                            <div className="transaction-date">
                                                {formatDate(transaction.timestamp)}
                                            </div>
                                        </div>
                                        <div className={`transaction-amount ${transaction.transactionType === 'DEPOSIT' ? 'positive' : 'negative'}`}>
                                            {transaction.transactionType === 'DEPOSIT' ? '+' : '-'}{formatCurrency(transaction.amount)}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state">
                            <div className="empty-icon">📝</div>
                            <p className="empty-text">No recent transactions</p>
                            <button 
                                onClick={() => navigate('/wallet/topup')}
                                className="btn btn-primary"
                                style={{marginTop: 'var(--space-4)'}}
                            >
                                Make Your First Transaction
                            </button>
                        </div>
                    )}
                </div>
            </div>
            <SetPinModal 
                isOpen={showPinModal}
                onClose={() => setShowPinModal(false)}
                onPinSet={handlePinSet}
            />
        </div>
    );
};

export default UserDashboard;