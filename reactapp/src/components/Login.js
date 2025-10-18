import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    
    const { login } = useAuth();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const result = await login(formData.email, formData.password);
        
        if (!result.success) {
            setError(result.message);
        }
        
        setLoading(false);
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
            padding: 'var(--space-6)'
        }}>
                <div className="banking-form" style={{
                    maxWidth: '480px',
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
                            💰
                        </div>
                        <h1 className="form-title">Welcome Back</h1>
                        <p className="form-subtitle">Sign in to your E-Wallet Pro account</p>
                    </div>
                    
                    {error && (
                        <div className="alert alert-error">
                            <span>⚠️</span>
                            {error}
                        </div>
                    )}
                    
                    <form onSubmit={handleSubmit} style={{textAlign: 'left'}}>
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
                            <label className="form-label">Password</label>
                            <input
                                type="password"
                                name="password"
                                className="form-input"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Enter your password"
                                required
                            />
                            <div style={{textAlign: 'right', marginTop: '8px'}}>
                                <Link 
                                    to="/forgot-password" 
                                    style={{
                                        color: 'var(--primary-600)',
                                        textDecoration: 'none',
                                        fontSize: '0.875rem'
                                    }}
                                >
                                    Forgot Password?
                                </Link>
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
                                    Signing In...
                                </>
                            ) : (
                                <>
                                    🔐 Sign In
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
                        Don't have an account?{' '}
                        <Link 
                            to="/register" 
                            style={{
                                color: 'var(--primary-600)',
                                textDecoration: 'none',
                                fontWeight: '600'
                            }}
                        >
                            Create Account
                        </Link>
                    </div>

                    {/* Demo Credentials */}
                    <div style={{
                        background: 'var(--gray-50)',
                        padding: 'var(--space-4)',
                        borderRadius: 'var(--radius-lg)',
                        marginTop: 'var(--space-4)'
                    }}>
                        <h4 style={{
                            fontSize: 'var(--text-sm)',
                            fontWeight: '600',
                            color: 'var(--gray-700)',
                            marginBottom: 'var(--space-2)'
                        }}>
                            Demo Credentials
                        </h4>
                        <div style={{fontSize: 'var(--text-sm)', color: 'var(--gray-600)'}}>
                            <div><strong>User:</strong> user@example.com / password123</div>
                            <div><strong>Admin:</strong> admin@example.com / admin123</div>
                        </div>
                    </div>
                </div>
        </div>
    );
};

export default Login;