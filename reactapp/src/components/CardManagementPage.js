import React, { useState } from 'react';

const CardManagementPage = () => {
    const [cards, setCards] = useState([
        {
            id: 1,
            type: 'Virtual Debit',
            number: '**** **** **** 1234',
            fullNumber: '4532 1234 5678 1234',
            expiryDate: '12/26',
            cvv: '123',
            status: 'active',
            balance: 2500.00,
            isVirtual: true
        },
        {
            id: 2,
            type: 'Physical Debit',
            number: '**** **** **** 5678',
            fullNumber: '4532 5678 9012 5678',
            expiryDate: '08/27',
            cvv: '456',
            status: 'active',
            balance: 2500.00,
            isVirtual: false
        }
    ]);

    const [showCardDetails, setShowCardDetails] = useState({});
    const [showCreateCard, setShowCreateCard] = useState(false);
    const [newCardType, setNewCardType] = useState('virtual');

    const toggleCardDetails = (cardId) => {
        setShowCardDetails(prev => ({
            ...prev,
            [cardId]: !prev[cardId]
        }));
    };

    const handleCardAction = (cardId, action) => {
        setCards(prev => prev.map(card => {
            if (card.id === cardId) {
                switch (action) {
                    case 'freeze':
                        return { ...card, status: card.status === 'frozen' ? 'active' : 'frozen' };
                    case 'delete':
                        if (window.confirm('Are you sure you want to delete this card? This action cannot be undone.')) {
                            return null;
                        }
                        return card;
                    default:
                        return card;
                }
            }
            return card;
        }).filter(Boolean));
    };

    const createNewCard = () => {
        const newCard = {
            id: Date.now(),
            type: newCardType === 'virtual' ? 'Virtual Debit' : 'Physical Debit',
            number: '**** **** **** ' + Math.floor(1000 + Math.random() * 9000),
            fullNumber: '4532 ' + Math.floor(1000 + Math.random() * 9000) + ' ' + 
                       Math.floor(1000 + Math.random() * 9000) + ' ' + 
                       Math.floor(1000 + Math.random() * 9000),
            expiryDate: '12/28',
            cvv: Math.floor(100 + Math.random() * 900).toString(),
            status: 'active',
            balance: 2500.00,
            isVirtual: newCardType === 'virtual'
        };
        
        setCards(prev => [...prev, newCard]);
        setShowCreateCard(false);
        setNewCardType('virtual');
    };

    const getCardIcon = (type) => {
        return type.includes('Virtual') ? '💳' : '🏦';
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'active': return 'status-success';
            case 'frozen': return 'status-warning';
            case 'expired': return 'status-error';
            default: return 'status-info';
        }
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <div className="page-title-section">
                    <h1 className="page-title">💳 Card Management</h1>
                    <p className="page-subtitle">Manage your debit cards and payment methods</p>
                </div>
                <div className="page-actions">
                    <button 
                        className="btn btn-primary"
                        onClick={() => setShowCreateCard(true)}
                    >
                        ➕ Add New Card
                    </button>
                </div>
            </div>

            {showCreateCard && (
                <div className="modal-overlay">
                    <div className="modal">
                        <div className="modal-header">
                            <h3>Create New Card</h3>
                            <button 
                                className="modal-close"
                                onClick={() => setShowCreateCard(false)}
                            >
                                ✕
                            </button>
                        </div>
                        <div className="modal-body">
                            <div className="form-group">
                                <label>Card Type</label>
                                <select 
                                    value={newCardType}
                                    onChange={(e) => setNewCardType(e.target.value)}
                                >
                                    <option value="virtual">Virtual Debit Card (Instant)</option>
                                    <option value="physical">Physical Debit Card (5-7 days delivery)</option>
                                </select>
                            </div>
                            <div className="card-preview">
                                <div className={`card-visual ${newCardType}`}>
                                    <div className="card-type">{getCardIcon(newCardType)} {newCardType === 'virtual' ? 'Virtual' : 'Physical'} Debit</div>
                                    <div className="card-number">**** **** **** ****</div>
                                    <div className="card-details">
                                        <span>Valid Thru: **/**</span>
                                        <span>CVV: ***</span>
                                    </div>
                                </div>
                            </div>
                            <div className="card-benefits">
                                <h4>Benefits:</h4>
                                <ul>
                                    {newCardType === 'virtual' ? (
                                        <>
                                            <li>✅ Instant activation</li>
                                            <li>✅ Perfect for online shopping</li>
                                            <li>✅ Enhanced security</li>
                                            <li>✅ Easy to freeze/unfreeze</li>
                                        </>
                                    ) : (
                                        <>
                                            <li>✅ Use at ATMs and physical stores</li>
                                            <li>✅ Contactless payments</li>
                                            <li>✅ Worldwide acceptance</li>
                                            <li>✅ Emergency cash access</li>
                                        </>
                                    )}
                                </ul>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button 
                                className="btn btn-secondary"
                                onClick={() => setShowCreateCard(false)}
                            >
                                Cancel
                            </button>
                            <button 
                                className="btn btn-primary"
                                onClick={createNewCard}
                            >
                                Create Card
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="cards-grid">
                {cards.map(card => (
                    <div key={card.id} className="card">
                        <div className="card-header">
                            <div className="card-title-section">
                                <div className="card-icon-header">{getCardIcon(card.type)}</div>
                                <div>
                                    <h3 className="card-title">{card.type}</h3>
                                    <p className="card-subtitle">{card.number}</p>
                                </div>
                            </div>
                            <span className={`status-badge ${getStatusColor(card.status)}`}>
                                {card.status.toUpperCase()}
                            </span>
                        </div>
                        <div className="card-body">
                            <div className="card-visual-container">
                                <div className={`card-visual ${card.isVirtual ? 'virtual' : 'physical'}`}>
                                    <div className="card-chip">📱</div>
                                    <div className="card-number">
                                        {showCardDetails[card.id] ? card.fullNumber : card.number}
                                    </div>
                                    <div className="card-details">
                                        <div className="card-detail">
                                            <span className="detail-label">Valid Thru</span>
                                            <span className="detail-value">{card.expiryDate}</span>
                                        </div>
                                        <div className="card-detail">
                                            <span className="detail-label">CVV</span>
                                            <span className="detail-value">
                                                {showCardDetails[card.id] ? card.cvv : '***'}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="card-info">
                                <div className="balance-info">
                                    <span className="balance-label">Available Balance</span>
                                    <span className="balance-amount">₹{card.balance.toLocaleString()}</span>
                                </div>
                            </div>

                            <div className="card-actions">
                                <button 
                                    className="btn btn-secondary"
                                    onClick={() => toggleCardDetails(card.id)}
                                >
                                    {showCardDetails[card.id] ? '🙈 Hide Details' : '👁️ Show Details'}
                                </button>
                                <button 
                                    className={`btn ${card.status === 'frozen' ? 'btn-success' : 'btn-warning'}`}
                                    onClick={() => handleCardAction(card.id, 'freeze')}
                                >
                                    {card.status === 'frozen' ? '🔓 Unfreeze' : '❄️ Freeze'}
                                </button>
                                <button 
                                    className="btn btn-danger"
                                    onClick={() => handleCardAction(card.id, 'delete')}
                                >
                                    🗑️ Delete
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="card-management-info">
                <div className="card">
                    <div className="card-header">
                        <div className="card-icon-header">ℹ️</div>
                        <h3 className="card-title">Card Management Information</h3>
                    </div>
                    <div className="card-body">
                        <div className="info-grid">
                            <div className="info-item">
                                <h4>🔒 Security Features</h4>
                                <ul>
                                    <li>Real-time fraud monitoring</li>
                                    <li>Instant freeze/unfreeze capability</li>
                                    <li>Secure chip technology</li>
                                    <li>Contactless payment protection</li>
                                </ul>
                            </div>
                            <div className="info-item">
                                <h4>💰 Fees & Limits</h4>
                                <ul>
                                    <li>No monthly maintenance fees</li>
                                    <li>Free ATM withdrawals (first 5/month)</li>
                                    <li>Daily spending limit: ₹4,15,000</li>
                                    <li>ATM withdrawal limit: ₹83,000/day</li>
                                </ul>
                            </div>
                            <div className="info-item">
                                <h4>🌍 Global Access</h4>
                                <ul>
                                    <li>Accepted worldwide</li>
                                    <li>Multi-currency support</li>
                                    <li>Travel notifications available</li>
                                    <li>Emergency card replacement</li>
                                </ul>
                            </div>
                            <div className="info-item">
                                <h4>📱 Digital Features</h4>
                                <ul>
                                    <li>Add to Apple Pay & Google Pay</li>
                                    <li>Virtual card for online shopping</li>
                                    <li>Real-time transaction alerts</li>
                                    <li>Spending category tracking</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CardManagementPage;