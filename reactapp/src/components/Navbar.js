import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
    };

    const getNavItems = () => {
        if (user?.role === 'ADMIN') {
            return [
                { path: '/dashboard', label: 'Dashboard', icon: '📊' },
                { path: '/analytics', label: 'Analytics', icon: '📈' },
                { path: '/users', label: 'Users', icon: '👥' },
                { path: '/transactions', label: 'Transactions', icon: '💳' },
                { path: '/reports', label: 'Reports', icon: '📋' },
                { path: '/profile', label: 'Profile', icon: '👤' },
                { path: '/notifications', label: 'Notifications', icon: '🔔' },
                { path: '/settings', label: 'Settings', icon: '⚙️' },
                { path: '/help', label: 'Help', icon: '🆘' }
            ];
        } else {
            return [
                { path: '/dashboard', label: 'Dashboard', icon: '📊' },
                { path: '/wallet', label: 'Wallet', icon: '💰' },
                { path: '/transactions', label: 'Transactions', icon: '💳' },
                { path: '/bills', label: 'Bill Pay', icon: '💳' },
                { path: '/qr', label: 'QR Pay', icon: '📱' },
                { path: '/cards', label: 'Cards', icon: '💳' },
                { path: '/profile', label: 'Profile', icon: '👤' },
                { path: '/notifications', label: 'Notifications', icon: '🔔' },
                { path: '/settings', label: 'Settings', icon: '⚙️' },
                { path: '/help', label: 'Help', icon: '🆘' }
            ];
        }
    };

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <div className="brand-icon"></div>
                E-Wallet Pro
            </div>
            
            <div className="navbar-content">
                <div className="nav-links">
                    {getNavItems().slice(0, 6).map((item) => (
                        <button
                            key={item.path}
                            onClick={() => navigate(item.path)}
                            className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                        >
                            <span className="nav-icon">{item.icon}</span>
                            {item.label}
                        </button>
                    ))}
                    <div className="nav-dropdown">
                        <button className="nav-link dropdown-toggle">
                            <span className="nav-icon">⋯</span>
                            More
                        </button>
                        <div className="dropdown-menu">
                            {getNavItems().slice(6).map((item) => (
                                <button
                                    key={item.path}
                                    onClick={() => navigate(item.path)}
                                    className={`dropdown-item ${location.pathname === item.path ? 'active' : ''}`}
                                >
                                    <span className="nav-icon">{item.icon}</span>
                                    {item.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
                
                <div className="navbar-user">
                    <div className="user-info">
                        <div className={`user-status ${user?.role?.toLowerCase()}`}></div>
                        <span className="user-details">
                            {user?.username} • {user?.role}
                        </span>
                    </div>
                    <button onClick={handleLogout} className="logout-btn">
                        Logout
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;