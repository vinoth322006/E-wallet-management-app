import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';

const ForgotPassword = () => {
    const [formData, setFormData] = useState({
        email: '',
        newPassword: '',
        confirmPassword: ''
    });
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');

        if (formData.newPassword !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (formData.newPassword.length < 6) {
            setError('Password must be at least 6 characters long');
            return;
        }

        setLoading(true);

        try {
            await api.post('/api/auth/forgot-password', {
                email: formData.email,
                newPassword: formData.newPassword
            });
            setMessage('Password reset successfully! You can now login with your new password.');
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to reset password');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            boxSizing: 'border-box'
        }}>
            <div style={{
                maxWidth: '480px',
                width: '100%',
                background: 'white',
                borderRadius: '16px',
                padding: '32px',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                textAlign: 'center',
                boxSizing: 'border-box'
            }}>
                    <div className="form-header">
                        <div style={{
                            width: '80px',
                            height: '80px',
                            background: 'var(--gradient-primary)',
                            borderRadius: 'var(--radius-2xl)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: 'var(--text-4xl)',
                            margin: '0 auto var(--space-6)'
                        }}>
                            🔐
                        </div>
                        <h1 className="form-title">Forgot Password</h1>
                        <p className="form-subtitle">Enter your email to reset your password</p>
                    </div>
                    
                    {error && (
                        <div className="alert alert-error">
                            <span>⚠️</span>
                            {error}
                        </div>
                    )}
                    
                    {message && (
                        <div className="alert alert-success">
                            <span>✅</span>
                            {message}
                        </div>
                    )}
                    
                    <form onSubmit={handleSubmit} style={{textAlign: 'left'}}>
                        <div style={{marginBottom: '24px'}}>
                            <label style={{display: 'block', fontSize: '0.875rem', fontWeight: '600', color: 'var(--gray-700)', marginBottom: '8px'}}>Email Address</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                                required
                                style={{width: '100%', padding: '16px 20px', border: '2px solid var(--gray-200)', borderRadius: '12px', fontSize: '1rem', background: 'white', fontFamily: 'inherit'}}
                            />
                        </div>
                        
                        <div style={{marginBottom: '24px'}}>
                            <label style={{display: 'block', fontSize: '0.875rem', fontWeight: '600', color: 'var(--gray-700)', marginBottom: '8px'}}>New Password</label>
                            <input
                                type="password"
                                name="newPassword"
                                value={formData.newPassword}
                                onChange={handleChange}
                                placeholder="Enter new password"
                                required
                                minLength="6"
                                style={{width: '100%', padding: '16px 20px', border: '2px solid var(--gray-200)', borderRadius: '12px', fontSize: '1rem', background: 'white', fontFamily: 'inherit'}}
                            />
                        </div>
                        
                        <div style={{marginBottom: '24px'}}>
                            <label style={{display: 'block', fontSize: '0.875rem', fontWeight: '600', color: 'var(--gray-700)', marginBottom: '8px'}}>Confirm Password</label>
                            <input
                                type="password"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                placeholder="Confirm new password"
                                required
                                minLength="6"
                                style={{width: '100%', padding: '16px 20px', border: '2px solid var(--gray-200)', borderRadius: '12px', fontSize: '1rem', background: 'white', fontFamily: 'inherit'}}
                            />
                        </div>
                        
                        <button 
                            type="submit" 
                            className="btn btn-primary btn-lg"
                            disabled={loading}
                            style={{width: '100%', marginBottom: 'var(--space-6)'}}
                        >
                            {loading ? (
                                <>
                                    <div className="loading-spinner" style={{width: '20px', height: '20px', marginRight: 'var(--space-2)'}}></div>
                                    Sending...
                                </>
                            ) : (
                                <>
                                    🔑 Reset Password
                                </>
                            )}
                        </button>
                    </form>
                    
                    <div style={{
                        textAlign: 'center',
                        padding: 'var(--space-4) 0',
                        borderTop: '1px solid var(--gray-200)',
                        color: 'var(--gray-600)'
                    }}>
                        Remember your password?{' '}
                        <Link 
                            to="/login" 
                            style={{
                                color: 'var(--primary-600)',
                                textDecoration: 'none',
                                fontWeight: '600'
                            }}
                        >
                            Sign In
                        </Link>
                    </div>
            </div>
        </div>
    );
};

export default ForgotPassword;