import React, { useState } from 'react';

const SetPinModal = ({ isOpen, onClose, onPinSet }) => {
    const [pin, setPin] = useState('');
    const [confirmPin, setConfirmPin] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        if (pin.length !== 4) {
            setError('PIN must be 4 digits');
            return;
        }
        if (pin !== confirmPin) {
            setError('PINs do not match');
            return;
        }
        
        setLoading(true);
        try {
            await onPinSet(pin);
            setPin('');
            setConfirmPin('');
            setError('');
            onClose();
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to set PIN');
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
        }}>
            <div style={{
                background: 'white',
                padding: '30px',
                borderRadius: '12px',
                minWidth: '350px',
                textAlign: 'center'
            }}>
                <h2 style={{marginBottom: '20px', color: '#333'}}>Set Transaction PIN</h2>
                <p style={{marginBottom: '20px', color: '#666'}}>Create a 4-digit PIN for secure transactions</p>
                
                {error && (
                    <div style={{
                        background: '#fee',
                        color: '#c33',
                        padding: '10px',
                        borderRadius: '6px',
                        marginBottom: '15px'
                    }}>
                        {error}
                    </div>
                )}

                <input
                    type="password"
                    maxLength="4"
                    value={pin}
                    onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
                    placeholder="Enter 4-digit PIN"
                    style={{
                        width: '100%',
                        padding: '12px',
                        border: '1px solid #ddd',
                        borderRadius: '6px',
                        marginBottom: '15px',
                        fontSize: '16px',
                        textAlign: 'center',
                        letterSpacing: '2px'
                    }}
                />

                <input
                    type="password"
                    maxLength="4"
                    value={confirmPin}
                    onChange={(e) => setConfirmPin(e.target.value.replace(/\D/g, ''))}
                    placeholder="Confirm PIN"
                    style={{
                        width: '100%',
                        padding: '12px',
                        border: '1px solid #ddd',
                        borderRadius: '6px',
                        marginBottom: '20px',
                        fontSize: '16px',
                        textAlign: 'center',
                        letterSpacing: '2px'
                    }}
                />

                <div style={{display: 'flex', gap: '10px', justifyContent: 'center'}}>
                    <button
                        onClick={onClose}
                        style={{
                            padding: '10px 20px',
                            border: '1px solid #ddd',
                            borderRadius: '6px',
                            background: 'white',
                            cursor: 'pointer'
                        }}
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit}
                        disabled={loading || pin.length !== 4 || confirmPin.length !== 4}
                        style={{
                            padding: '10px 20px',
                            border: 'none',
                            borderRadius: '6px',
                            background: '#007bff',
                            color: 'white',
                            cursor: 'pointer',
                            opacity: (loading || pin.length !== 4 || confirmPin.length !== 4) ? 0.5 : 1
                        }}
                    >
                        {loading ? 'Setting...' : 'Set PIN'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SetPinModal;