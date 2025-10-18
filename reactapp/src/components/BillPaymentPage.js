import React, { useState } from 'react';
import { CURRENCY_CONFIG } from '../utils/currency';

const BillPaymentPage = () => {
    const [selectedBiller, setSelectedBiller] = useState('');
    const [paymentForm, setPaymentForm] = useState({
        accountNumber: '',
        amount: '',
        dueDate: '',
        notes: ''
    });
    const [savedBillers, setSavedBillers] = useState([
        { id: 1, name: 'Electric Company', accountNumber: '****1234', category: 'utilities' },
        { id: 2, name: 'Internet Provider', accountNumber: '****5678', category: 'telecom' }
    ]);

    const billerCategories = [
        {
            name: 'Utilities',
            icon: '⚡',
            billers: [
                { id: 'electric', name: 'Electric Company', fee: 0 },
                { id: 'gas', name: 'Gas Company', fee: 0 },
                { id: 'water', name: 'Water Department', fee: 0 }
            ]
        },
        {
            name: 'Telecom',
            icon: '📱',
            billers: [
                { id: 'mobile', name: 'Mobile Provider', fee: 1.99 },
                { id: 'internet', name: 'Internet Provider', fee: 1.99 },
                { id: 'cable', name: 'Cable TV', fee: 1.99 }
            ]
        },
        {
            name: 'Financial',
            icon: '🏦',
            billers: [
                { id: 'credit', name: 'Credit Card', fee: 2.99 },
                { id: 'loan', name: 'Personal Loan', fee: 2.99 },
                { id: 'mortgage', name: 'Mortgage', fee: 4.99 }
            ]
        },
        {
            name: 'Insurance',
            icon: '🛡️',
            billers: [
                { id: 'auto', name: 'Auto Insurance', fee: 1.99 },
                { id: 'health', name: 'Health Insurance', fee: 1.99 },
                { id: 'home', name: 'Home Insurance', fee: 1.99 }
            ]
        }
    ];

    const handlePayment = (e) => {
        e.preventDefault();
        console.log('Processing payment:', { selectedBiller, ...paymentForm });
        alert('Payment scheduled successfully!');
        setPaymentForm({ accountNumber: '', amount: '', dueDate: '', notes: '' });
    };

    const handleQuickPay = (biller) => {
        console.log('Quick pay for:', biller);
        alert(`Quick payment initiated for ${biller.name}`);
    };

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <h1>💳 Bill Payment</h1>
                <p>Pay your bills quickly and securely</p>
            </div>

            <div className="bill-payment-container">
                <div className="saved-billers">
                    <h3>Quick Pay - Saved Billers</h3>
                    <div className="saved-billers-grid">
                        {savedBillers.map(biller => (
                            <div key={biller.id} className="saved-biller-card">
                                <div className="biller-info">
                                    <h4>{biller.name}</h4>
                                    <p>Account: {biller.accountNumber}</p>
                                </div>
                                <button 
                                    onClick={() => handleQuickPay(biller)}
                                    className="btn-primary"
                                >
                                    Pay Now
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="biller-categories">
                    <h3>Pay New Bill</h3>
                    <div className="categories-grid">
                        {billerCategories.map(category => (
                            <div key={category.name} className="category-section">
                                <h4>{category.icon} {category.name}</h4>
                                <div className="billers-list">
                                    {category.billers.map(biller => (
                                        <div 
                                            key={biller.id} 
                                            className={`biller-item ${selectedBiller === biller.id ? 'selected' : ''}`}
                                            onClick={() => setSelectedBiller(biller.id)}
                                        >
                                            <span>{biller.name}</span>
                                            <span className="fee">
                                                {biller.fee > 0 ? `₹${Math.round(biller.fee * 83)} fee` : 'No fee'}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {selectedBiller && (
                    <div className="payment-form">
                        <h3>Payment Details</h3>
                        <form onSubmit={handlePayment}>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Account Number</label>
                                    <input
                                        type="text"
                                        value={paymentForm.accountNumber}
                                        onChange={(e) => setPaymentForm({...paymentForm, accountNumber: e.target.value})}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Amount (₹)</label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        value={paymentForm.amount}
                                        onChange={(e) => setPaymentForm({...paymentForm, amount: e.target.value})}
                                        required
                                    />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Due Date (Optional)</label>
                                <input
                                    type="date"
                                    value={paymentForm.dueDate}
                                    onChange={(e) => setPaymentForm({...paymentForm, dueDate: e.target.value})}
                                />
                            </div>
                            <div className="form-group">
                                <label>Notes (Optional)</label>
                                <textarea
                                    value={paymentForm.notes}
                                    onChange={(e) => setPaymentForm({...paymentForm, notes: e.target.value})}
                                    rows="3"
                                />
                            </div>
                            <div className="payment-summary">
                                <div className="summary-row">
                                    <span>Amount:</span>
                                    <span>₹{paymentForm.amount || '0.00'}</span>
                                </div>
                                <div className="summary-row">
                                    <span>Processing Fee:</span>
                                    <span>{CURRENCY_CONFIG.symbol}0.00</span>
                                </div>
                                <div className="summary-row total">
                                    <span>Total:</span>
                                    <span>₹{paymentForm.amount || '0.00'}</span>
                                </div>
                            </div>
                            <button type="submit" className="btn-primary">
                                Schedule Payment
                            </button>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BillPaymentPage;