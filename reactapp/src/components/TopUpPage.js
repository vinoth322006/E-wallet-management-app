import React, { useState, useEffect } from 'react';
import { getWallet, topUpWallet } from '../utils/api';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { formatCurrency, CURRENCY_CONFIG, QUICK_AMOUNTS } from '../utils/currency';

const TopUpPage = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [wallet, setWallet] = useState(null);
    const [amount, setAmount] = useState('');
    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        fetchWallet();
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

    const handleTopUp = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setProcessing(true);
        
        try {
            await topUpWallet(parseFloat(amount));
            setSuccess('Top-up successful! Your wallet has been updated.');
            setAmount('');
            fetchWallet();
            
            // Auto redirect after success
            setTimeout(() => {
                navigate('/wallet');
            }, 2000);
        } catch (error) {
            setError(error.response?.data?.message || 'Top-up failed. Please try again.');
        } finally {
            setProcessing(false);
        }
    };





    if (loading) {
        return (
            <div className="loading">
                <div className="loading-spinner"></div>
                <p>Loading wallet information...</p>
            </div>
        );
    }

    return (
        <div className="page-container fade-in">
            <div className="page-header">
                <div>
                    <button 
                        onClick={() => navigate('/wallet')} 
                        className="btn btn-secondary"
                        style={{marginBottom: 'var(--space-4)'}}
                    >
                        ← Back to Wallet
                    </button>
                    <h1 className="page-title">Add Funds</h1>
                    <p className="page-subtitle">Top up your wallet with instant deposits</p>
                </div>
            </div>

            {error && <div className="alert alert-error">{error}</div>}
            {success && <div className="alert alert-success">{success}</div>}

            <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 'var(--space-8)',
                marginBottom: 'var(--space-8)'
            }}>
                {/* Current Balance Card */}
                <div className="banking-card banking-card-premium">
                    <div className="card-body" style={{padding: 'var(--space-6)'}}>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 'var(--space-3)',
                            marginBottom: 'var(--space-4)'
                        }}>
                            <div style={{
                                width: '48px',
                                height: '48px',
                                background: 'rgba(255, 255, 255, 0.2)',
                                borderRadius: 'var(--radius-lg)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: 'var(--text-xl)'
                            }}>
                                💳
                            </div>
                            <div>
                                <div style={{
                                    fontSize: 'var(--text-sm)',
                                    opacity: '0.9',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em'
                                }}>
                                    Current Balance
                                </div>
                                <div style={{
                                    fontSize: 'var(--text-lg)',
                                    fontWeight: '600',
                                    opacity: '0.9'
                                }}>
                                    {user?.username}
                                </div>
                            </div>
                        </div>
                        
                        <div style={{
                            fontSize: 'var(--text-4xl)',
                            fontWeight: '900',
                            fontFamily: 'JetBrains Mono, monospace',
                            letterSpacing: '-0.02em'
                        }}>
                            {wallet ? formatCurrency(wallet.balance) : `${CURRENCY_CONFIG.symbol}0.00`}
                        </div>
                    </div>
                </div>

                {/* Payment Method Card */}
                <div className="banking-card">
                    <div className="card-header">
                        <div className="card-title">
                            <span className="card-icon">💳</span>
                            Payment Method
                        </div>
                    </div>
                    <div className="card-body">
                        <div style={{
                            background: 'var(--gray-50)',
                            borderRadius: 'var(--radius-lg)',
                            padding: 'var(--space-4)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 'var(--space-3)'
                        }}>
                            <div style={{
                                width: '40px',
                                height: '40px',
                                background: 'var(--primary-100)',
                                borderRadius: 'var(--radius-md)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: 'var(--text-lg)'
                            }}>
                                🏦
                            </div>
                            <div>
                                <div style={{
                                    fontWeight: '600',
                                    color: 'var(--gray-900)',
                                    marginBottom: 'var(--space-1)'
                                }}>
                                    Demo Bank Account
                                </div>
                                <div style={{
                                    fontSize: 'var(--text-sm)',
                                    color: 'var(--gray-600)'
                                }}>
                                    Instant transfer • No fees
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Top-up Form */}
            <div className="banking-form">
                <div className="form-header">
                    <h2 className="form-title">Select Amount</h2>
                    <p className="form-subtitle">Choose how much you'd like to add to your wallet</p>
                </div>

                {/* Quick Amount Selection */}
                <div style={{marginBottom: 'var(--space-6)'}}>
                    <label className="form-label">Quick Select</label>
                    <div className="quick-amount-grid">
                        {QUICK_AMOUNTS.map((quickAmount) => (
                            <button
                                key={quickAmount}
                                type="button"
                                className={`amount-btn ${amount === quickAmount.toString() ? 'active' : ''}`}
                                onClick={() => setAmount(quickAmount.toString())}
                            >
                                {CURRENCY_CONFIG.symbol}{quickAmount}
                            </button>
                        ))}
                    </div>
                </div>

                <form onSubmit={handleTopUp}>
                    <div className="form-group">
                        <label className="form-label">Custom Amount</label>
                        <div style={{position: 'relative'}}>
                            <span style={{
                                position: 'absolute',
                                left: 'var(--space-5)',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                color: 'var(--gray-500)',
                                fontSize: 'var(--text-lg)',
                                fontWeight: '600'
                            }}>
                                {CURRENCY_CONFIG.symbol}
                            </span>
                            <input
                                type="number"
                                step="0.01"
                                min="0.01"
                                max="5000000"
                                className="form-input"
                                style={{paddingLeft: 'var(--space-10)'}}
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                placeholder="0.00"
                                required
                            />
                        </div>
                        {amount && (
                            <div style={{
                                marginTop: 'var(--space-2)',
                                fontSize: 'var(--text-sm)',
                                color: 'var(--gray-600)'
                            }}>
                                You will add {formatCurrency(parseFloat(amount) || 0)} to your wallet
                            </div>
                        )}
                    </div>

                    {/* Transaction Summary */}
                    {amount && (
                        <div style={{
                            background: 'var(--gray-50)',
                            borderRadius: 'var(--radius-lg)',
                            padding: 'var(--space-5)',
                            marginBottom: 'var(--space-6)',
                            border: '1px solid var(--gray-200)'
                        }}>
                            <h4 style={{
                                fontSize: 'var(--text-lg)',
                                fontWeight: '600',
                                color: 'var(--gray-900)',
                                marginBottom: 'var(--space-3)'
                            }}>
                                Transaction Summary
                            </h4>
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                marginBottom: 'var(--space-2)'
                            }}>
                                <span>Amount to add:</span>
                                <span style={{fontWeight: '600'}}>{formatCurrency(parseFloat(amount) || 0)}</span>
                            </div>
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                marginBottom: 'var(--space-2)'
                            }}>
                                <span>Processing fee:</span>
                                <span style={{color: 'var(--success-600)', fontWeight: '600'}}>FREE</span>
                            </div>
                            <div style={{
                                borderTop: '1px solid var(--gray-300)',
                                paddingTop: 'var(--space-2)',
                                display: 'flex',
                                justifyContent: 'space-between'
                            }}>
                                <span style={{fontWeight: '600'}}>New balance:</span>
                                <span style={{fontWeight: '700', fontSize: 'var(--text-lg)'}}>
                                    {formatCurrency((wallet?.balance || 0) + (parseFloat(amount) || 0))}
                                </span>
                            </div>
                        </div>
                    )}
                    
                    <button 
                        type="submit" 
                        className="btn btn-primary btn-lg"
                        disabled={processing || !amount}
                        style={{width: '100%'}}
                    >
                        {processing ? (
                            <>
                                <div className="loading-spinner" style={{width: '20px', height: '20px', marginRight: 'var(--space-2)'}}></div>
                                Processing...
                            </>
                        ) : (
                            <>
                                💰 Add {amount ? formatCurrency(parseFloat(amount)) : `${CURRENCY_CONFIG.symbol}0.00`}
                            </>
                        )}
                    </button>
                </form>

                {/* Security Notice */}
                <div style={{
                    background: 'var(--primary-50)',
                    padding: 'var(--space-4)',
                    borderRadius: 'var(--radius-lg)',
                    marginTop: 'var(--space-6)',
                    border: '1px solid var(--primary-200)'
                }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--space-2)',
                        fontSize: 'var(--text-sm)',
                        color: 'var(--primary-700)'
                    }}>
                        <span>🔒</span>
                        <span>Your transaction is secured with bank-level encryption</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TopUpPage;