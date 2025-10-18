import React, { useState, useEffect } from 'react';
import { getUserProfile, updateUserProfile } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import './ProfilePage.css';

const ProfilePage = () => {
    const { user } = useAuth();
    const [profile, setProfile] = useState({
        firstName: '',
        lastName: '',
        phone: '',
        address: ''
    });
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const response = await getUserProfile();
            setProfile({
                firstName: response.data.firstName || '',
                lastName: response.data.lastName || '',
                phone: response.data.phone || '',
                address: response.data.address || ''
            });
        } catch (error) {
            setError('Failed to fetch profile data');
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = () => {
        setIsEditing(true);
        setError('');
        setSuccess('');
    };

    const handleCancel = () => {
        setIsEditing(false);
        fetchProfile(); // Reset to original data
    };

    const handleSave = async () => {
        setError('');
        setSuccess('');
        setSaving(true);

        try {
            await updateUserProfile(profile);
            setSuccess('Profile updated successfully!');
            setIsEditing(false);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to update profile');
        } finally {
            setSaving(false);
        }
    };

    const handleChange = (e) => {
        setProfile({
            ...profile,
            [e.target.name]: e.target.value
        });
    };

    if (loading) {
        return <div className="loading">Loading...</div>;
    }

    return (
        <div className="profile-container">
            <div className="profile-header">
                <h1>My Profile</h1>
                <p>Manage your personal information</p>
            </div>

            {error && <div className="alert error">{error}</div>}
            {success && <div className="alert success">{success}</div>}

            <div className="profile-content">
                <div className="profile-card">
                    <div className="card-header">
                        <div className="header-left">
                            <div className="profile-avatar">
                                {profile.firstName ? profile.firstName.charAt(0).toUpperCase() : user?.username?.charAt(0).toUpperCase() || 'U'}
                            </div>
                            <div className="header-info">
                                <h2>{profile.firstName && profile.lastName ? `${profile.firstName} ${profile.lastName}` : user?.username}</h2>
                                <p className="user-role">{user?.role}</p>
                            </div>
                        </div>
                        <div className="header-actions">
                            {!isEditing ? (
                                <button className="edit-btn" onClick={handleEdit}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                                        <path d="m18.5 2.5 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                                    </svg>
                                    Edit
                                </button>
                            ) : (
                                <div className="edit-actions">
                                    <button className="save-btn" onClick={handleSave} disabled={saving}>
                                        {saving ? 'Saving...' : 'Save'}
                                    </button>
                                    <button className="cancel-btn" onClick={handleCancel}>
                                        Cancel
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="profile-details">
                        <div className="detail-section">
                            <h3>Account Information</h3>
                            <div className="detail-grid">
                                <div className="detail-item">
                                    <label>Username</label>
                                    <span>{user?.username}</span>
                                </div>
                                <div className="detail-item">
                                    <label>Email</label>
                                    <span>{user?.email}</span>
                                </div>
                                <div className="detail-item">
                                    <label>Account Number</label>
                                    <span style={{fontFamily: 'monospace', fontSize: '1.1rem', fontWeight: 'bold'}}>
                                        {user?.accountNumber || 'N/A'}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="detail-section">
                            <h3>Personal Information</h3>
                            <div className="detail-grid">
                                <div className="detail-item">
                                    <label>First Name</label>
                                    {isEditing ? (
                                        <input
                                            type="text"
                                            name="firstName"
                                            value={profile.firstName}
                                            onChange={handleChange}
                                            placeholder="Enter first name"
                                        />
                                    ) : (
                                        <span>{profile.firstName || 'Not provided'}</span>
                                    )}
                                </div>
                                <div className="detail-item">
                                    <label>Last Name</label>
                                    {isEditing ? (
                                        <input
                                            type="text"
                                            name="lastName"
                                            value={profile.lastName}
                                            onChange={handleChange}
                                            placeholder="Enter last name"
                                        />
                                    ) : (
                                        <span>{profile.lastName || 'Not provided'}</span>
                                    )}
                                </div>
                                <div className="detail-item">
                                    <label>Phone</label>
                                    {isEditing ? (
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={profile.phone}
                                            onChange={handleChange}
                                            placeholder="Enter phone number"
                                        />
                                    ) : (
                                        <span>{profile.phone || 'Not provided'}</span>
                                    )}
                                </div>
                                <div className="detail-item full-width">
                                    <label>Address</label>
                                    {isEditing ? (
                                        <textarea
                                            name="address"
                                            value={profile.address}
                                            onChange={handleChange}
                                            placeholder="Enter address"
                                            rows="3"
                                        />
                                    ) : (
                                        <span>{profile.address || 'Not provided'}</span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;