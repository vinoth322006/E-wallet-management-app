import React, { useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';

const ResetPassword = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const token = searchParams.get('token');
    
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');

        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (password.length < 6) {
            setError('Password must be at least 6 characters long');
            return;
        }

        setLoading(true);

        try {
            await api.post('/api/auth/reset-password', { 
                token, 
                newPassword: password 
            });
            setMessage('Password reset successfully! Redirecting to login...');
            setTimeout(() => navigate('/login'), 2000);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to reset password');
        } finally {
            setLoading(false);
        }
    };

    if (!token) {
        return (
            <div className="banking-app" style={{background: 'linear-gradient(135deg, var(--primary-600) 0%, var(--primary-800) 100%)'}}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '100vh',
                    padding: 'var(--space-6)'
                }}>
                    <div className="banking-form" style={{
                        maxWidth: '480px',
                        width: '100%',
                        background: 'white',
                        borderRadius: 'var(--radius-2xl)',
                        padding: 'var(--space-8)',
                        boxShadow: 'var(--shadow-2xl)',
                        textAlign: 'center'
                    }}>
                        <h1>Invalid Reset Link</h1>
                        <p>This password reset link is invalid or has expired.</p>
                        <Link to="/forgot-password" className="btn btn-primary">
                            Request New Reset Link
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="banking-app" style={{background: 'linear-gradient(135deg, var(--primary-600) 0%, var(--primary-800) 100%)'}}>
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '100vh',
                padding: 'var(--space-6)'
            }}>
                <div className="banking-form" style={{
                    maxWidth: '480px',
                    width: '100%',
                    background: 'white',
                    borderRadius: 'var(--radius-2xl)',
                    padding: 'var(--space-8)',
                    boxShadow: 'var(--shadow-2xl)'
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
                            🔑
                        </div>
                        <h1 className="form-title">Reset Password</h1>
                        <p className="form-subtitle">Enter your new password</p>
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
                    
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label">New Password</label>
                            <input
                                type="password"
                                className="form-input"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter new password"
                                required
                                minLength="6"
                            />
                        </div>
                        
                        <div className="form-group">
                            <label className="form-label">Confirm Password</label>
                            <input
                                type="password"
                                className="form-input"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="Confirm new password"
                                required
                                minLength="6"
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
                                    Resetting...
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
        </div>
    );
};

export default ResetPassword;