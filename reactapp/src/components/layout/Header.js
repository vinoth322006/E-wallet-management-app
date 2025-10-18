import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Header = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <header className="banking-header">
            <div className="header-content">
                <div className="header-left">
                    <div className="brand-section">
                        <div className="brand-icon">
                            <span>💰</span>
                        </div>
                        <div className="brand-text">
                            <h1>SecureBank</h1>
                            <span>Digital Wallet</span>
                        </div>
                    </div>
                </div>
                
                <div className="header-right">
                    <div className="user-section">
                        <div className="user-avatar">
                            {user?.username?.charAt(0).toUpperCase()}
                        </div>
                        <div className="user-info">
                            <span className="user-name">{user?.username}</span>
                            <span className="user-role">{user?.role}</span>
                        </div>
                        <button onClick={handleLogout} className="logout-btn">
                            <span>🚪</span>
                            Logout
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;