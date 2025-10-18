import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = ({ isOpen, onClose }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [isCollapsed, setIsCollapsed] = useState(false);
    
    const handleNavigation = (path) => {
        navigate(path);
        if (onClose) onClose(); // Close mobile sidebar after navigation
    };

    const getNavItems = () => {
        if (user?.role === 'ADMIN') {
            return [
                { path: '/dashboard', label: 'Dashboard', icon: '📊' },
                { path: '/analytics', label: 'Analytics', icon: '📈' },
                { path: '/users', label: 'Users', icon: '👥' },
                { path: '/transactions', label: 'Transactions', icon: '💳' },
                { path: '/reports', label: 'Reports', icon: '📋' },
                { path: '/calculator', label: 'Calculator', icon: '🧮' },
                { path: '/news', label: 'News', icon: '📰' },
                { path: '/profile', label: 'Profile', icon: '👤' },
                { path: '/notifications', label: 'Notifications', icon: '🔔' },
                { path: '/settings', label: 'Settings', icon: '⚙️' },
                { path: '/help', label: 'Help', icon: '🆘' }
            ];
        } else {
            return [
                { path: '/dashboard', label: 'Dashboard', icon: '📊' },
                { path: '/wallet', label: 'Wallet', icon: '💰' },
                { path: '/friends', label: 'Friends', icon: '👥' },
                { path: '/transactions', label: 'Transactions', icon: '💳' },
                { path: '/expenses', label: 'Expenses', icon: '📈' },
                { path: '/cards', label: 'Cards', icon: '💳' },
                { path: '/calculator', label: 'Calculator', icon: '🧮' },
                { path: '/news', label: 'News', icon: '📰' },
                { path: '/profile', label: 'Profile', icon: '👤' },
                { path: '/notifications', label: 'Notifications', icon: '🔔' },
                { path: '/settings', label: 'Settings', icon: '⚙️' },
                { path: '/help', label: 'Help', icon: '🆘' }
            ];
        }
    };

    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && (
                <div 
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'rgba(0, 0, 0, 0.5)',
                        zIndex: 999,
                        display: 'none'
                    }}
                    className="mobile-overlay"
                    onClick={onClose}
                />
            )}
            
            <div className={`banking-sidebar ${isCollapsed ? 'collapsed' : ''} ${isOpen ? 'open' : ''}`}>
            <div className="sidebar-brand">
                <div className="brand-logo">
                    💰
                </div>
                <div className="brand-text">E-Wallet Pro</div>
                <button 
                    className="collapse-btn"
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    style={{
                        position: 'absolute',
                        right: '16px',
                        background: 'rgba(255,255,255,0.1)',
                        border: 'none',
                        color: 'white',
                        padding: '8px',
                        borderRadius: '6px',
                        cursor: 'pointer'
                    }}
                >
                    {isCollapsed ? '→' : '←'}
                </button>
            </div>

            <div className="sidebar-user">
                <div className="user-profile">
                    <div className="user-avatar">
                        {user?.username?.charAt(0).toUpperCase()}
                    </div>
                    <div className="user-info">
                        <div className="user-name">{user?.username}</div>
                        <div className="user-role">{user?.role}</div>
                        <div className="user-account">
                            #{user?.accountNumber}
                        </div>
                    </div>
                </div>
            </div>

            <nav className="sidebar-nav">
                {getNavItems().map((item) => (
                    <button
                        key={item.path}
                        onClick={() => handleNavigation(item.path)}
                        className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
                        title={isCollapsed ? item.label : ''}
                    >
                        <span className="nav-icon">{item.icon}</span>
                        <span className="nav-label">{item.label}</span>
                    </button>
                ))}
            </nav>

            <div className="sidebar-footer">
                <button onClick={logout} className="logout-btn" title={isCollapsed ? 'Logout' : ''}>
                    <span className="nav-icon">🚪</span>
                    <span className="nav-label">Logout</span>
                </button>
            </div>
        </div>
        </>
    );
};

export default Sidebar;