import React, { useState, useEffect } from 'react';
import { getWallet, transferFunds } from '../utils/api';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { formatCurrency, CURRENCY_CONFIG, TRANSACTION_LIMITS } from '../utils/currency';

const TransferPage = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [wallet, setWallet] = useState(null);
    const [transferData, setTransferData] = useState({
        recipientAccountNumber: '',
        amount: '',
        expenseCategory: 'OTHER',
        description: ''
    });
    
    const categories = [
        'FOOD', 'TRANSPORT', 'SHOPPING', 'ENTERTAINMENT', 
        'BILLS', 'HEALTHCARE', 'EDUCATION', 'OTHER'
    ];
    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [showPinModal, setShowPinModal] = useState(false);
    const [transactionPin, setTransactionPin] = useState('');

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

    const handleTransfer = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setShowPinModal(true);
    };
    
    const confirmTransfer = async () => {
        if (!transactionPin || transactionPin.length !== 4) {
            setError('Please enter 4-digit PIN');
            return;
        }
        
        setProcessing(true);
        setShowPinModal(false);
        
        try {
            await transferFunds(transferData.recipientAccountNumber, parseFloat(transferData.amount), transferData.expenseCategory, transferData.description, transactionPin);
            setSuccess('Transfer completed successfully! The recipient will receive the funds instantly.');
            setTransferData({ recipientAccountNumber: '', amount: '', expenseCategory: 'OTHER', description: '' });
            setTransactionPin('');
            fetchWallet();
            
            setTimeout(() => {
                navigate('/wallet');
            }, 3000);
        } catch (error) {
            setError(error.response?.data?.message || 'Transfer failed. Please check the details and try again.');
        } finally {
            setProcessing(false);
        }
    };



    const isValidTransfer = () => {
        const amount = parseFloat(transferData.amount);
        return transferData.recipientAccountNumber && 
               transferData.amount && 
               amount > 0 && 
               wallet && 
               amount <= wallet.balance &&
               transferData.recipientAccountNumber.length === 12;
    };

    const quickAmounts = [1000, 5000, 10000, 25000];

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
                    <h1 className="page-title">Send Money</h1>
                    <p className="page-subtitle">Transfer funds to other users instantly and securely</p>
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
                {/* Available Balance Card */}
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
                                    Available Balance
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

                {/* Transfer Limits Card */}
                <div className="banking-card">
                    <div className="card-header">
                        <div className="card-title">
                            <span className="card-icon">🔒</span>
                            Transfer Limits
                        </div>
                    </div>
                    <div className="card-body">
                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 'var(--space-3)'
                        }}>
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center'
                            }}>
                                <span style={{color: 'var(--gray-600)'}}>Daily Limit:</span>
                                <span style={{fontWeight: '600'}}>{formatCurrency(TRANSACTION_LIMITS.daily)}</span>
                            </div>
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center'
                            }}>
                                <span style={{color: 'var(--gray-600)'}}>Per Transaction:</span>
                                <span style={{fontWeight: '600'}}>{formatCurrency(TRANSACTION_LIMITS.single)}</span>
                            </div>
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center'
                            }}>
                                <span style={{color: 'var(--gray-600)'}}>Transfer Fee:</span>
                                <span style={{fontWeight: '600', color: 'var(--success-600)'}}>FREE</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Transfer Form */}
            <div className="banking-form">
                <div className="form-header">
                    <h2 className="form-title">Transfer Details</h2>
                    <p className="form-subtitle">Enter recipient information and amount</p>
                </div>

                <form onSubmit={handleTransfer}>
                    <div className="form-group">
                        <label className="form-label">Recipient Account Number</label>
                        <input
                            type="text"
                            className="form-input text-monospace"
                            value={transferData.recipientAccountNumber}
                            onChange={(e) => setTransferData({
                                ...transferData,
                                recipientAccountNumber: e.target.value.replace(/\D/g, '').slice(0, 12)
                            })}
                            placeholder="Enter 12-digit account number"
                            maxLength="12"
                            required
                            style={{
                                fontFamily: 'JetBrains Mono, monospace',
                                letterSpacing: '2px'
                            }}
                        />
                        {transferData.recipientAccountNumber && transferData.recipientAccountNumber.length !== 12 && (
                            <div className="form-error">
                                Account number must be exactly 12 digits
                            </div>
                        )}
                    </div>

                    {/* Quick Amount Selection */}
                    <div style={{marginBottom: 'var(--space-6)'}}>
                        <label className="form-label">Quick Select</label>
                        <div className="quick-amount-grid">
                            {quickAmounts.map((quickAmount) => (
                                <button
                                    key={quickAmount}
                                    type="button"
                                    className={`amount-btn ${transferData.amount === quickAmount.toString() ? 'active' : ''}`}
                                    onClick={() => setTransferData({
                                        ...transferData,
                                        amount: quickAmount.toString()
                                    })}
                                    disabled={wallet && quickAmount > wallet.balance}
                                >
                                    ₹{quickAmount}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Transfer Amount</label>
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
                                ₹
                            </span>
                            <input
                                type="number"
                                step="0.01"
                                min="0.01"
                                max="5000000"
                                className="form-input"
                                style={{paddingLeft: 'var(--space-10)'}}
                                value={transferData.amount}
                                onChange={(e) => setTransferData({
                                    ...transferData,
                                    amount: e.target.value
                                })}
                                placeholder="0.00"
                                required
                            />
                        </div>
                        {transferData.amount && wallet && parseFloat(transferData.amount) > wallet.balance && (
                            <div className="form-error">
                                Amount exceeds available balance
                            </div>
                        )}
                    </div>

                    <div className="form-group">
                        <label className="form-label">Expense Category</label>
                        <select
                            className="form-input"
                            value={transferData.expenseCategory}
                            onChange={(e) => setTransferData({
                                ...transferData,
                                expenseCategory: e.target.value
                            })}
                            required
                        >
                            {categories.map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Description (Optional)</label>
                        <input
                            type="text"
                            className="form-input"
                            value={transferData.description}
                            onChange={(e) => setTransferData({
                                ...transferData,
                                description: e.target.value
                            })}
                            placeholder="What is this transfer for?"
                            maxLength="100"
                        />
                    </div>

                    {/* Transfer Summary */}
                    {transferData.amount && isValidTransfer() && (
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
                                Transfer Summary
                            </h4>
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                marginBottom: 'var(--space-2)'
                            }}>
                                <span>To Account:</span>
                                <span style={{fontFamily: 'JetBrains Mono, monospace', fontWeight: '600'}}>
                                    {transferData.recipientAccountNumber}
                                </span>
                            </div>
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                marginBottom: 'var(--space-2)'
                            }}>
                                <span>Transfer Amount:</span>
                                <span style={{fontWeight: '600'}}>{formatCurrency(parseFloat(transferData.amount))}</span>
                            </div>
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                marginBottom: 'var(--space-2)'
                            }}>
                                <span>Transfer Fee:</span>
                                <span style={{color: 'var(--success-600)', fontWeight: '600'}}>FREE</span>
                            </div>
                            <div style={{
                                borderTop: '1px solid var(--gray-300)',
                                paddingTop: 'var(--space-2)',
                                display: 'flex',
                                justifyContent: 'space-between'
                            }}>
                                <span style={{fontWeight: '600'}}>Remaining Balance:</span>
                                <span style={{fontWeight: '700', fontSize: 'var(--text-lg)'}}>
                                    {formatCurrency(wallet.balance - parseFloat(transferData.amount))}
                                </span>
                            </div>
                        </div>
                    )}
                    
                    <button 
                        type="submit" 
                        className="btn btn-primary btn-lg"
                        disabled={processing || !isValidTransfer()}
                        style={{width: '100%'}}
                    >
                        {processing ? (
                            <>
                                <div className="loading-spinner" style={{width: '20px', height: '20px', marginRight: 'var(--space-2)'}}></div>
                                Processing Transfer...
                            </>
                        ) : (
                            <>
                                🔄 Send {transferData.amount ? formatCurrency(parseFloat(transferData.amount)) : `${CURRENCY_CONFIG.symbol}0.00`}
                            </>
                        )}
                    </button>
                </form>

                {/* Security Notice */}
                <div style={{
                    background: 'var(--warning-50)',
                    padding: 'var(--space-4)',
                    borderRadius: 'var(--radius-lg)',
                    marginTop: 'var(--space-6)',
                    border: '1px solid var(--warning-200)'
                }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 'var(--space-2)',
                        fontSize: 'var(--text-sm)',
                        color: 'var(--warning-700)'
                    }}>
                        <span>⚠️</span>
                        <div>
                            <strong>Important:</strong> Please verify the recipient account number carefully. 
                            Transfers are instant and cannot be reversed once completed.
                        </div>
                    </div>
                </div>
            </div>
            
            {showPinModal && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(0, 0, 0, 0.5)',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    zIndex: 2000
                }}>
                    <div style={{
                        background: 'white',
                        padding: '30px',
                        borderRadius: '15px',
                        textAlign: 'center',
                        minWidth: '300px'
                    }}>
                        <h3 style={{margin: '0 0 20px 0', color: '#333'}}>Enter Transaction PIN</h3>
                        <input
                            type="password"
                            maxLength="4"
                            value={transactionPin}
                            onChange={(e) => setTransactionPin(e.target.value)}
                            placeholder="4-digit PIN"
                            style={{
                                width: '100%',
                                padding: '15px',
                                fontSize: '18px',
                                textAlign: 'center',
                                border: '2px solid #e9ecef',
                                borderRadius: '10px',
                                marginBottom: '20px',
                                letterSpacing: '5px'
                            }}
                        />
                        <div style={{display: 'flex', gap: '10px'}}>
                            <button 
                                onClick={() => {
                                    setShowPinModal(false);
                                    setTransactionPin('');
                                }}
                                style={{
                                    flex: 1,
                                    padding: '12px',
                                    border: 'none',
                                    borderRadius: '8px',
                                    background: '#f8f9fa',
                                    color: '#666',
                                    cursor: 'pointer'
                                }}
                            >
                                Cancel
                            </button>
                            <button 
                                onClick={confirmTransfer}
                                disabled={transactionPin.length !== 4}
                                style={{
                                    flex: 1,
                                    padding: '12px',
                                    border: 'none',
                                    borderRadius: '8px',
                                    background: transactionPin.length === 4 ? '#007bff' : '#ccc',
                                    color: 'white',
                                    cursor: transactionPin.length === 4 ? 'pointer' : 'not-allowed'
                                }}
                            >
                                Confirm Transfer
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TransferPage;