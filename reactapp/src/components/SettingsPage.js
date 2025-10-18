import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { getUserProfile, updateUserProfile, setTransactionPin } from '../utils/api';

const SettingsPage = () => {
    const { user } = useAuth();
    const [profile, setProfile] = useState({
        firstName: '',
        lastName: '',
        phone: '',
        address: ''
    });
    const [settings, setSettings] = useState({
        emailNotifications: true,
        smsNotifications: false,
        twoFactorAuth: false,
        transactionLimits: {
            daily: 1000,
            monthly: 10000
        }
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState('');
    const [currentPin, setCurrentPin] = useState('');
    const [newPin, setNewPin] = useState('');
    const [confirmPin, setConfirmPin] = useState('');
    const [showPinSection, setShowPinSection] = useState(false);

    const fetchProfile = useCallback(async () => {
        try {
            const response = await getUserProfile();
            setProfile(response.data || {});
        } catch (error) {
            console.error('Failed to fetch profile:', error);
        }
    }, []);

    useEffect(() => {
        fetchProfile();
    }, [fetchProfile]);

    const handleProfileUpdate = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        try {
            await updateUserProfile(profile);
            setMessage('Profile updated successfully!');
            setMessageType('success');
        } catch (error) {
            setMessage('Failed to update profile');
            setMessageType('error');
        } finally {
            setLoading(false);
        }
    };

    const handleSettingChange = (setting, value) => {
        setSettings(prev => ({
            ...prev,
            [setting]: value
        }));
    };

    const handlePasswordChange = () => {
        alert('Password change functionality would be implemented here');
    };
    
    const handlePinChange = async (e) => {
        e.preventDefault();
        if (newPin !== confirmPin) {
            setMessage('PINs do not match');
            setMessageType('error');
            return;
        }
        if (newPin.length !== 4) {
            setMessage('PIN must be 4 digits');
            setMessageType('error');
            return;
        }
        
        setLoading(true);
        try {
            await setTransactionPin(newPin);
            setMessage('Transaction PIN updated successfully!');
            setMessageType('success');
            setCurrentPin('');
            setNewPin('');
            setConfirmPin('');
            setShowPinSection(false);
        } catch (error) {
            setMessage(error.response?.data?.message || 'Failed to update PIN');
            setMessageType('error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <div className="page-title-section">
                    <h1 className="page-title">⚙️ Account Settings</h1>
                    <p className="page-subtitle">Manage your account preferences and security settings</p>
                </div>
            </div>

            {message && (
                <div className={`alert alert-${messageType}`}>
                    {message}
                </div>
            )}

            <div className="dashboard-grid">
                <div className="card">
                    <div className="card-header">
                        <div className="card-icon-header">👤</div>
                        <h3 className="card-title">Profile Information</h3>
                    </div>
                    <div className="card-body">
                        <form onSubmit={handleProfileUpdate}>
                            <div className="form-grid">
                                <div className="form-group">
                                    <label>First Name</label>
                                    <input
                                        type="text"
                                        value={profile.firstName || ''}
                                        onChange={(e) => setProfile({...profile, firstName: e.target.value})}
                                        placeholder="Enter first name"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Last Name</label>
                                    <input
                                        type="text"
                                        value={profile.lastName || ''}
                                        onChange={(e) => setProfile({...profile, lastName: e.target.value})}
                                        placeholder="Enter last name"
                                    />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Phone Number</label>
                                <input
                                    type="tel"
                                    value={profile.phone || ''}
                                    onChange={(e) => setProfile({...profile, phone: e.target.value})}
                                    placeholder="Enter phone number"
                                />
                            </div>
                            <div className="form-group">
                                <label>Address</label>
                                <textarea
                                    value={profile.address || ''}
                                    onChange={(e) => setProfile({...profile, address: e.target.value})}
                                    rows="3"
                                    placeholder="Enter your address"
                                />
                            </div>
                            <button type="submit" disabled={loading} className="btn btn-primary">
                                {loading ? 'Updating...' : 'Update Profile'}
                            </button>
                        </form>
                    </div>
                </div>

                <div className="card">
                    <div className="card-header">
                        <div className="card-icon-header">🔔</div>
                        <h3 className="card-title">Notification Preferences</h3>
                    </div>
                    <div className="card-body">
                        <div className="settings-list">
                            <div className="setting-item">
                                <div className="setting-info">
                                    <div className="setting-label">Email Notifications</div>
                                    <div className="setting-description">Receive transaction alerts via email</div>
                                </div>
                                <label className="toggle-switch">
                                    <input
                                        type="checkbox"
                                        checked={settings.emailNotifications}
                                        onChange={(e) => handleSettingChange('emailNotifications', e.target.checked)}
                                    />
                                    <span className="toggle-slider"></span>
                                </label>
                            </div>
                            <div className="setting-item">
                                <div className="setting-info">
                                    <div className="setting-label">SMS Notifications</div>
                                    <div className="setting-description">Receive transaction alerts via SMS</div>
                                </div>
                                <label className="toggle-switch">
                                    <input
                                        type="checkbox"
                                        checked={settings.smsNotifications}
                                        onChange={(e) => handleSettingChange('smsNotifications', e.target.checked)}
                                    />
                                    <span className="toggle-slider"></span>
                                </label>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="card-header">
                        <div className="card-icon-header">🔒</div>
                        <h3 className="card-title">Security Settings</h3>
                    </div>
                    <div className="card-body">
                        <div className="settings-list">
                            <div className="setting-item">
                                <div className="setting-info">
                                    <div className="setting-label">Two-Factor Authentication</div>
                                    <div className="setting-description">Add extra security to your account</div>
                                </div>
                                <label className="toggle-switch">
                                    <input
                                        type="checkbox"
                                        checked={settings.twoFactorAuth}
                                        onChange={(e) => handleSettingChange('twoFactorAuth', e.target.checked)}
                                    />
                                    <span className="toggle-slider"></span>
                                </label>
                            </div>
                        </div>
                        <div className="security-actions">
                            <button className="btn btn-secondary" onClick={handlePasswordChange}>
                                🔑 Change Password
                            </button>
                            <button 
                                className="btn btn-primary" 
                                onClick={() => setShowPinSection(!showPinSection)}
                            >
                                🔢 {showPinSection ? 'Cancel' : 'Set/Change PIN'}
                            </button>
                        </div>
                        
                        {showPinSection && (
                            <div className="pin-section">
                                <h4>Transaction PIN</h4>
                                <form onSubmit={handlePinChange}>
                                    <div className="form-group">
                                        <label>New PIN (4 digits)</label>
                                        <input
                                            type="password"
                                            maxLength="4"
                                            value={newPin}
                                            onChange={(e) => setNewPin(e.target.value)}
                                            placeholder="Enter 4-digit PIN"
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Confirm PIN</label>
                                        <input
                                            type="password"
                                            maxLength="4"
                                            value={confirmPin}
                                            onChange={(e) => setConfirmPin(e.target.value)}
                                            placeholder="Confirm PIN"
                                            required
                                        />
                                    </div>
                                    <button type="submit" disabled={loading} className="btn btn-primary">
                                        {loading ? 'Updating...' : 'Update PIN'}
                                    </button>
                                </form>
                            </div>
                        )}
                    </div>
                </div>

                <div className="card">
                    <div className="card-header">
                        <div className="card-icon-header">💰</div>
                        <h3 className="card-title">Transaction Limits</h3>
                    </div>
                    <div className="card-body">
                        <div className="form-grid">
                            <div className="form-group">
                                <label>Daily Limit</label>
                                <div className="input-with-currency">
                                    <span className="currency-symbol">$</span>
                                    <input
                                        type="number"
                                        value={settings.transactionLimits.daily}
                                        onChange={(e) => setSettings({
                                            ...settings,
                                            transactionLimits: {
                                                ...settings.transactionLimits,
                                                daily: Number(e.target.value)
                                            }
                                        })}
                                        min="0"
                                        step="100"
                                    />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Monthly Limit</label>
                                <div className="input-with-currency">
                                    <span className="currency-symbol">$</span>
                                    <input
                                        type="number"
                                        value={settings.transactionLimits.monthly}
                                        onChange={(e) => setSettings({
                                            ...settings,
                                            transactionLimits: {
                                                ...settings.transactionLimits,
                                                monthly: Number(e.target.value)
                                            }
                                        })}
                                        min="0"
                                        step="1000"
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="limit-info">
                            <p>💡 Higher limits may require additional verification</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;