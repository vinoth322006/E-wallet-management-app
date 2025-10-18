import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'USER',
        firstName: '',
        lastName: '',
        phone: '',
        address: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    
    const { register } = useAuth();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        
        // Client-side validation
        if (!formData.username.trim()) {
            setError('Username is required');
            return;
        }
        
        if (!formData.email.trim()) {
            setError('Email is required');
            return;
        }
        
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters long');
            return;
        }

        setLoading(true);
        
        try {
            const result = await register({
                username: formData.username,
                email: formData.email,
                password: formData.password,
                role: formData.role,
                firstName: formData.firstName,
                lastName: formData.lastName,
                phone: formData.phone,
                address: formData.address
            });
            
            if (!result.success) {
                setError(result.message || 'Registration failed. Please try again.');
            }
        } catch (error) {
            setError('Registration failed. Please check your connection and try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'linear-gradient(135deg, var(--primary-600) 0%, var(--primary-800) 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 'var(--space-6)',
            overflowY: 'auto'
        }}>
                <div className="banking-form" style={{
                    maxWidth: '600px',
                    width: '100%',
                    background: 'white',
                    borderRadius: 'var(--radius-2xl)',
                    padding: 'var(--space-8)',
                    boxShadow: 'var(--shadow-2xl)',
                    margin: '0 auto',
                    textAlign: 'center'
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
                            🚀
                        </div>
                        <h1 className="form-title">Create Account</h1>
                        <p className="form-subtitle">Join E-Wallet Pro and start managing your finances</p>
                    </div>
                    
                    {error && (
                        <div className="alert alert-error">
                            <span>⚠️</span>
                            {error}
                        </div>
                    )}
                    
                    <form onSubmit={handleSubmit} style={{textAlign: 'left'}}>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            gap: 'var(--space-4)',
                            marginBottom: 'var(--space-6)'
                        }}>
                            <div className="form-group">
                                <label className="form-label">First Name</label>
                                <input
                                    type="text"
                                    name="firstName"
                                    className="form-input"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    placeholder="Enter first name"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Last Name</label>
                                <input
                                    type="text"
                                    name="lastName"
                                    className="form-input"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    placeholder="Enter last name"
                                    required
                                />
                            </div>
                        </div>
                        
                        <div className="form-group">
                            <label className="form-label">Username</label>
                            <input
                                type="text"
                                name="username"
                                className="form-input"
                                value={formData.username}
                                onChange={handleChange}
                                placeholder="Choose a username"
                                required
                            />
                        </div>
                        
                        <div className="form-group">
                            <label className="form-label">Email Address</label>
                            <input
                                type="email"
                                name="email"
                                className="form-input"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                                required
                            />
                        </div>
                        
                        <div className="form-group">
                            <label className="form-label">Phone Number</label>
                            <input
                                type="tel"
                                name="phone"
                                className="form-input"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="Enter phone number"
                            />
                        </div>
                        
                        <div className="form-group">
                            <label className="form-label">Address</label>
                            <textarea
                                name="address"
                                className="form-input"
                                value={formData.address}
                                onChange={handleChange}
                                placeholder="Enter your address"
                                rows="2"
                                style={{resize: 'vertical'}}
                            />
                        </div>
                        
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            gap: 'var(--space-4)',
                            marginBottom: 'var(--space-6)'
                        }}>
                            <div className="form-group">
                                <label className="form-label">Password</label>
                                <input
                                    type="password"
                                    name="password"
                                    className="form-input"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Create password"
                                    required
                                />
                            </div>
                            
                            <div className="form-group">
                                <label className="form-label">Confirm Password</label>
                                <input
                                    type="password"
                                    name="confirmPassword"
                                    className="form-input"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    placeholder="Confirm password"
                                    required
                                />
                            </div>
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
                                    Creating Account...
                                </>
                            ) : (
                                <>
                                    🚀 Create Account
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
                        Already have an account?{' '}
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

                    {/* Security Notice */}
                    <div style={{
                        background: 'var(--primary-50)',
                        padding: 'var(--space-4)',
                        borderRadius: 'var(--radius-lg)',
                        marginTop: 'var(--space-4)',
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
                            <span>Your information is protected with bank-level security</span>
                        </div>
                    </div>
                </div>
        </div>
    );
};

export default Register;