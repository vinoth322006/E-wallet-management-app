import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

const QRCodePage = () => {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState('receive');
    const [qrData, setQrData] = useState('');
    const [amount, setAmount] = useState('');
    const [description, setDescription] = useState('');
    const [scannedData, setScannedData] = useState('');

    useEffect(() => {
        generateQRCode();
    }, [amount, description, user]);

    const generateQRCode = () => {
        const paymentData = {
            type: 'payment_request',
            recipient: user?.email,
            amount: amount || 0,
            description: description || 'Payment Request',
            timestamp: Date.now()
        };
        setQrData(JSON.stringify(paymentData));
    };

    const handleScan = () => {
        // Simulate QR code scanning
        const mockScannedData = {
            type: 'payment_request',
            recipient: 'john@example.com',
            amount: 25.50,
            description: 'Coffee payment'
        };
        setScannedData(JSON.stringify(mockScannedData, null, 2));
    };

    const processPayment = () => {
        try {
            const paymentData = JSON.parse(scannedData);
            console.log('Processing payment:', paymentData);
            alert(`Payment of $${paymentData.amount} to ${paymentData.recipient} initiated!`);
        } catch (error) {
            alert('Invalid QR code data');
        }
    };

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <h1>📱 QR Code Payments</h1>
                <p>Send and receive payments using QR codes</p>
            </div>

            <div className="qr-tabs">
                <button 
                    className={activeTab === 'receive' ? 'tab active' : 'tab'}
                    onClick={() => setActiveTab('receive')}
                >
                    Receive Payment
                </button>
                <button 
                    className={activeTab === 'send' ? 'tab active' : 'tab'}
                    onClick={() => setActiveTab('send')}
                >
                    Send Payment
                </button>
            </div>

            {activeTab === 'receive' && (
                <div className="qr-receive">
                    <div className="qr-generator">
                        <h3>Generate Payment QR Code</h3>
                        <div className="form-group">
                            <label>Amount (Optional)</label>
                            <input
                                type="number"
                                step="0.01"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                placeholder="Enter amount"
                            />
                        </div>
                        <div className="form-group">
                            <label>Description (Optional)</label>
                            <input
                                type="text"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="What's this payment for?"
                            />
                        </div>
                        
                        <div className="qr-display">
                            <div className="qr-placeholder">
                                <div className="qr-code-mock">
                                    <div className="qr-pattern">
                                        {Array.from({length: 25}).map((_, i) => (
                                            <div key={i} className={`qr-dot ${Math.random() > 0.5 ? 'filled' : ''}`}></div>
                                        ))}
                                    </div>
                                </div>
                                <p>QR Code for Payment Request</p>
                                <div className="qr-info">
                                    <p><strong>Recipient:</strong> {user?.email}</p>
                                    {amount && <p><strong>Amount:</strong> ${amount}</p>}
                                    {description && <p><strong>Description:</strong> {description}</p>}
                                </div>
                            </div>
                        </div>
                        
                        <div className="qr-actions">
                            <button className="btn-secondary">Share QR Code</button>
                            <button className="btn-secondary">Download QR Code</button>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'send' && (
                <div className="qr-send">
                    <div className="qr-scanner">
                        <h3>Scan QR Code to Pay</h3>
                        <div className="scanner-area">
                            <div className="camera-placeholder">
                                <div className="scan-frame">
                                    <div className="scan-corners">
                                        <div className="corner top-left"></div>
                                        <div className="corner top-right"></div>
                                        <div className="corner bottom-left"></div>
                                        <div className="corner bottom-right"></div>
                                    </div>
                                    <p>Position QR code within the frame</p>
                                </div>
                            </div>
                            <button onClick={handleScan} className="btn-primary">
                                📷 Simulate Scan
                            </button>
                        </div>

                        {scannedData && (
                            <div className="scanned-result">
                                <h4>Scanned Payment Request</h4>
                                <div className="payment-details">
                                    <pre>{scannedData}</pre>
                                </div>
                                <div className="payment-actions">
                                    <button onClick={processPayment} className="btn-primary">
                                        Confirm Payment
                                    </button>
                                    <button onClick={() => setScannedData('')} className="btn-secondary">
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="recent-qr-payments">
                        <h4>Recent QR Payments</h4>
                        <div className="payment-history">
                            <div className="payment-item">
                                <span>Coffee Shop - ₹375</span>
                                <span>2 hours ago</span>
                            </div>
                            <div className="payment-item">
                                <span>Gas Station - ₹2,900</span>
                                <span>Yesterday</span>
                            </div>
                            <div className="payment-item">
                                <span>Restaurant - ₹2,400</span>
                                <span>3 days ago</span>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default QRCodePage;