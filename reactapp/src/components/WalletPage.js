import React, { useState, useEffect } from 'react';
import { getWallet, getUserTransactions } from '../utils/api';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { formatCurrency, CURRENCY_CONFIG } from '../utils/currency';

const WalletPage = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [wallet, setWallet] = useState(null);
    const [recentTransactions, setRecentTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchWallet();
        fetchRecentTransactions();
    }, []);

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
                size: 10,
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
                <p>Loading your wallet...</p>
            </div>
        );
    }

    return (
        <div className="page-container fade-in">
            <div className="page-header">
                <div>
                    <h1 className="page-title">My Wallet</h1>
                    <p className="page-subtitle">Manage your digital wallet and transactions</p>
                </div>
                <div className="page-actions">
                    <button 
                        onClick={() => navigate('/wallet/topup')}
                        className="btn btn-primary"
                    >
                        💰 Add Funds
                    </button>
                    <button 
                        onClick={() => navigate('/wallet/transfer')}
                        className="btn btn-secondary"
                    >
                        🔄 Send Money
                    </button>
                </div>
            </div>

            {error && <div className="alert alert-error">{error}</div>}

            {/* Wallet Card */}
            <div className="banking-card banking-card-premium" style={{marginBottom: 'var(--space-8)'}}>
                <div className="card-body" style={{padding: 'var(--space-8)'}}>
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        marginBottom: 'var(--space-6)'
                    }}>
                        <div>
                            <div style={{
                                fontSize: 'var(--text-sm)',
                                opacity: '0.9',
                                marginBottom: 'var(--space-2)',
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em'
                            }}>
                                E-Wallet Pro
                            </div>
                            <div style={{
                                fontSize: 'var(--text-lg)',
                                fontWeight: '600',
                                opacity: '0.9'
                            }}>
                                {user?.username}
                            </div>
                        </div>
                        <div style={{
                            width: '48px',
                            height: '48px',
                            background: 'rgba(255, 255, 255, 0.2)',
                            borderRadius: 'var(--radius-lg)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: 'var(--text-2xl)'
                        }}>
                            💳
                        </div>
                    </div>
                    
                    <div style={{
                        fontSize: 'var(--text-5xl)',
                        fontWeight: '900',
                        marginBottom: 'var(--space-4)',
                        fontFamily: 'JetBrains Mono, monospace',
                        letterSpacing: '-0.02em'
                    }}>
                        {wallet ? formatCurrency(wallet.balance) : `${CURRENCY_CONFIG.symbol}0.00`}
                    </div>
                    
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}>
                        <div>
                            <div style={{
                                fontSize: 'var(--text-sm)',
                                opacity: '0.8',
                                marginBottom: 'var(--space-1)'
                            }}>
                                Account Number
                            </div>
                            <div style={{
                                fontFamily: 'JetBrains Mono, monospace',
                                fontSize: 'var(--text-lg)',
                                fontWeight: '600',
                                letterSpacing: '2px'
                            }}>
                                {user?.accountNumber}
                            </div>
                        </div>
                        <div style={{
                            background: 'rgba(255, 255, 255, 0.2)',
                            padding: 'var(--space-2) var(--space-3)',
                            borderRadius: 'var(--radius-full)',
                            fontSize: 'var(--text-sm)',
                            fontWeight: '600'
                        }}>
                            ✓ Active
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="action-grid">
                <div className="action-card" onClick={() => navigate('/wallet/topup')}>
                    <div className="action-icon">💰</div>
                    <div className="action-title">Add Funds</div>
                    <div className="action-description">Top up your wallet with instant deposits</div>
                </div>
                
                <div className="action-card" onClick={() => navigate('/wallet/transfer')}>
                    <div className="action-icon">🔄</div>
                    <div className="action-title">Send Money</div>
                    <div className="action-description">Transfer funds to other users securely</div>
                </div>
                
                <div className="action-card" onClick={() => navigate('/transactions')}>
                    <div className="action-icon">📊</div>
                    <div className="action-title">View History</div>
                    <div className="action-description">Check all your transaction records</div>
                </div>
            </div>

            {/* Wallet Stats */}
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon">💰</div>
                        <div className="stat-label">Available Balance</div>
                    </div>
                    <div className="stat-value">{wallet ? formatCurrency(wallet.balance) : `${CURRENCY_CONFIG.symbol}0.00`}</div>
                    <div className="stat-change positive">
                        ↑ Ready to spend
                    </div>
                </div>
                
                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon">📈</div>
                        <div className="stat-label">Total Transactions</div>
                    </div>
                    <div className="stat-value">{recentTransactions.length}</div>
                    <div className="stat-change">
                        This month
                    </div>
                </div>
                
                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon">🔒</div>
                        <div className="stat-label">Security Level</div>
                    </div>
                    <div className="stat-value" style={{fontSize: '1.5rem', color: 'var(--success-600)'}}>High</div>
                    <div className="stat-change positive">
                        ✓ Protected
                    </div>
                </div>
            </div>

            {/* Recent Transactions */}
            <div className="banking-card">
                <div className="card-header">
                    <div className="card-title">
                        <span className="card-icon">🕰️</span>
                        Recent Transactions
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
                            {recentTransactions.slice(0, 8).map((transaction) => (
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
                            <p className="empty-text">No transactions yet</p>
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

            {/* Security Notice */}
            <div className="alert alert-info">
                <span>🔒</span>
                <div>
                    <strong>Your wallet is secure:</strong> All transactions are protected with bank-level encryption and multi-factor authentication.
                </div>
            </div>
        </div>
    );
};

export default WalletPage;