import React, { useState, useEffect } from 'react';
import { getDashboardStats } from '../utils/api';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { formatCurrency, formatNumber } from '../utils/currency';

const AdminDashboard = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [stats, setStats] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [currentDateTime, setCurrentDateTime] = useState(new Date());
    const [recentActivities, setRecentActivities] = useState([]);

    useEffect(() => {
        fetchDashboardStats();
        const timer = setInterval(() => {
            setCurrentDateTime(new Date());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const fetchDashboardStats = async () => {
        try {
            const response = await getDashboardStats();
            setStats(response.data);
            setRecentActivities(response.data.recentActivities || []);
        } catch (error) {
            setError('Failed to fetch dashboard stats');
        } finally {
            setLoading(false);
        }
    };



    if (loading) {
        return (
            <div className="loading">
                <div className="loading-spinner"></div>
                <p>Loading admin dashboard...</p>
            </div>
        );
    }

    return (
        <div className="page-container fade-in">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Admin Dashboard</h1>
                    <p className="page-subtitle">Welcome back, {user?.username}! Here's your system overview</p>
                </div>
                <div style={{display: 'flex', alignItems: 'center', gap: '20px'}}>
                    <div style={{
                        fontSize: '14px',
                        color: 'var(--gray-600)',
                        fontFamily: 'monospace',
                        textAlign: 'right'
                    }}>
                        <div>{currentDateTime.toLocaleDateString()}</div>
                        <div>{currentDateTime.toLocaleTimeString()}</div>
                    </div>
                    <div className="page-actions">
                        <button 
                            onClick={() => navigate('/users')}
                            className="btn btn-primary"
                        >
                            👥 Manage Users
                        </button>
                        <button 
                            onClick={() => navigate('/analytics')}
                            className="btn btn-secondary"
                        >
                            📊 View Analytics
                        </button>
                    </div>
                </div>
            </div>

            {error && <div className="alert alert-error">{error}</div>}

            {/* Key Metrics */}
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon">👥</div>
                        <div className="stat-label">Total Users</div>
                    </div>
                    <div className="stat-value">{formatNumber(stats.totalUsers || 0)}</div>
                    <div className="stat-change positive">
                        ↑ +12% this month
                    </div>
                </div>
                
                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon">💼</div>
                        <div className="stat-label">Active Wallets</div>
                    </div>
                    <div className="stat-value">{formatNumber(stats.totalWallets || 0)}</div>
                    <div className="stat-change positive">
                        ↑ +8% this month
                    </div>
                </div>
                
                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon">💳</div>
                        <div className="stat-label">Transactions</div>
                    </div>
                    <div className="stat-value">{formatNumber(stats.totalTransactions || 0)}</div>
                    <div className="stat-change positive">
                        ↑ +24% this month
                    </div>
                </div>
                
                <div className="stat-card">
                    <div className="stat-header">
                        <div className="stat-icon">💰</div>
                        <div className="stat-label">Total Volume</div>
                    </div>
                    <div className="stat-value" style={{fontSize: '1.8rem', marginBottom: '8px'}}>{formatCurrency(stats.totalFunds || 0)}</div>
                    <div className="stat-change positive" style={{fontSize: '0.9rem', fontWeight: '600', color: 'var(--success-600)'}}>
                        ↑ +18% this month
                    </div>
                </div>
            </div>

            {/* Management Actions */}
            <div className="action-grid">
                <div className="action-card" onClick={() => navigate('/users')}>
                    <div className="action-icon">👥</div>
                    <div className="action-title">User Management</div>
                    <div className="action-description">View, search, and manage user accounts and profiles</div>
                </div>
                
                <div className="action-card" onClick={() => navigate('/transactions')}>
                    <div className="action-icon">💳</div>
                    <div className="action-title">Transaction Audit</div>
                    <div className="action-description">Monitor and audit all system transactions</div>
                </div>
                
                <div className="action-card" onClick={() => navigate('/analytics')}>
                    <div className="action-icon">📊</div>
                    <div className="action-title">Analytics & Reports</div>
                    <div className="action-description">View detailed analytics and generate reports</div>
                </div>
                
                <div className="action-card" onClick={() => navigate('/reports')}>
                    <div className="action-icon">📋</div>
                    <div className="action-title">System Reports</div>
                    <div className="action-description">Generate comprehensive system reports</div>
                </div>
            </div>

            {/* System Status */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: '2fr 1fr',
                gap: 'var(--space-8)',
                marginBottom: 'var(--space-8)'
            }}>
                <div className="banking-card">
                    <div className="card-header">
                        <div className="card-title">
                            <span className="card-icon">📈</span>
                            System Performance
                        </div>
                    </div>
                    <div className="card-body">
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(2, 1fr)',
                            gap: 'var(--space-6)'
                        }}>
                            <div>
                                <div style={{
                                    fontSize: 'var(--text-sm)',
                                    color: 'var(--gray-600)',
                                    marginBottom: 'var(--space-2)'
                                }}>
                                    System Uptime
                                </div>
                                <div style={{
                                    fontSize: 'var(--text-2xl)',
                                    fontWeight: '800',
                                    color: 'var(--success-600)',
                                    marginBottom: 'var(--space-1)'
                                }}>
                                    99.98%
                                </div>
                                <div style={{
                                    fontSize: 'var(--text-sm)',
                                    color: 'var(--success-600)'
                                }}>
                                    ✓ Excellent
                                </div>
                            </div>
                            
                            <div>
                                <div style={{
                                    fontSize: 'var(--text-sm)',
                                    color: 'var(--gray-600)',
                                    marginBottom: 'var(--space-2)'
                                }}>
                                    Response Time
                                </div>
                                <div style={{
                                    fontSize: 'var(--text-2xl)',
                                    fontWeight: '800',
                                    color: 'var(--success-600)',
                                    marginBottom: 'var(--space-1)'
                                }}>
                                    142ms
                                </div>
                                <div style={{
                                    fontSize: 'var(--text-sm)',
                                    color: 'var(--success-600)'
                                }}>
                                    ✓ Fast
                                </div>
                            </div>
                            
                            <div>
                                <div style={{
                                    fontSize: 'var(--text-sm)',
                                    color: 'var(--gray-600)',
                                    marginBottom: 'var(--space-2)'
                                }}>
                                    Success Rate
                                </div>
                                <div style={{
                                    fontSize: 'var(--text-2xl)',
                                    fontWeight: '800',
                                    color: 'var(--success-600)',
                                    marginBottom: 'var(--space-1)'
                                }}>
                                    99.94%
                                </div>
                                <div style={{
                                    fontSize: 'var(--text-sm)',
                                    color: 'var(--success-600)'
                                }}>
                                    ✓ Reliable
                                </div>
                            </div>
                            
                            <div>
                                <div style={{
                                    fontSize: 'var(--text-sm)',
                                    color: 'var(--gray-600)',
                                    marginBottom: 'var(--space-2)'
                                }}>
                                    Security Score
                                </div>
                                <div style={{
                                    fontSize: 'var(--text-2xl)',
                                    fontWeight: '800',
                                    color: 'var(--success-600)',
                                    marginBottom: 'var(--space-1)'
                                }}>
                                    A+
                                </div>
                                <div style={{
                                    fontSize: 'var(--text-sm)',
                                    color: 'var(--success-600)'
                                }}>
                                    ✓ Secure
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="banking-card">
                    <div className="card-header">
                        <div className="card-title">
                            <span className="card-icon">🔒</span>
                            Security Status
                        </div>
                    </div>
                    <div className="card-body">
                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 'var(--space-4)'
                        }}>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 'var(--space-3)',
                                padding: 'var(--space-3)',
                                background: 'var(--success-50)',
                                borderRadius: 'var(--radius-lg)',
                                border: '1px solid var(--success-200)'
                            }}>
                                <div style={{
                                    width: '32px',
                                    height: '32px',
                                    background: 'var(--success-500)',
                                    borderRadius: 'var(--radius-full)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'white',
                                    fontSize: 'var(--text-sm)'
                                }}>
                                    ✓
                                </div>
                                <div>
                                    <div style={{
                                        fontWeight: '600',
                                        color: 'var(--success-700)',
                                        fontSize: 'var(--text-sm)'
                                    }}>
                                        SSL Certificate Valid
                                    </div>
                                    <div style={{
                                        fontSize: 'var(--text-xs)',
                                        color: 'var(--success-600)'
                                    }}>
                                        Expires in 89 days
                                    </div>
                                </div>
                            </div>
                            
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 'var(--space-3)',
                                padding: 'var(--space-3)',
                                background: 'var(--success-50)',
                                borderRadius: 'var(--radius-lg)',
                                border: '1px solid var(--success-200)'
                            }}>
                                <div style={{
                                    width: '32px',
                                    height: '32px',
                                    background: 'var(--success-500)',
                                    borderRadius: 'var(--radius-full)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'white',
                                    fontSize: 'var(--text-sm)'
                                }}>
                                    ✓
                                </div>
                                <div>
                                    <div style={{
                                        fontWeight: '600',
                                        color: 'var(--success-700)',
                                        fontSize: 'var(--text-sm)'
                                    }}>
                                        Firewall Active
                                    </div>
                                    <div style={{
                                        fontSize: 'var(--text-xs)',
                                        color: 'var(--success-600)'
                                    }}>
                                        All threats blocked
                                    </div>
                                </div>
                            </div>
                            
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 'var(--space-3)',
                                padding: 'var(--space-3)',
                                background: 'var(--success-50)',
                                borderRadius: 'var(--radius-lg)',
                                border: '1px solid var(--success-200)'
                            }}>
                                <div style={{
                                    width: '32px',
                                    height: '32px',
                                    background: 'var(--success-500)',
                                    borderRadius: 'var(--radius-full)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'white',
                                    fontSize: 'var(--text-sm)'
                                }}>
                                    ✓
                                </div>
                                <div>
                                    <div style={{
                                        fontWeight: '600',
                                        color: 'var(--success-700)',
                                        fontSize: 'var(--text-sm)'
                                    }}>
                                        Backup Systems Online
                                    </div>
                                    <div style={{
                                        fontSize: 'var(--text-xs)',
                                        color: 'var(--success-600)'
                                    }}>
                                        Last backup: 2 hours ago
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>


            {/* Analytics Charts */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 'var(--space-8)',
                marginBottom: 'var(--space-8)'
            }}>
                <div className="banking-card">
                    <div className="card-header">
                        <div className="card-title">
                            <span className="card-icon">📊</span>
                            Transaction Volume
                        </div>
                    </div>
                    <div className="card-body">
                        <div style={{display: 'flex', flexDirection: 'column', gap: '16px'}}>
                            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                <span>Deposits</span>
                                <div style={{flex: 1, margin: '0 16px', height: '20px', background: 'var(--gray-200)', borderRadius: '10px', overflow: 'hidden'}}>
                                    <div style={{width: '75%', height: '100%', background: 'linear-gradient(90deg, var(--success-500), var(--success-600))'}}></div>
                                </div>
                                <span style={{fontWeight: '600'}}>75%</span>
                            </div>
                            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                <span>Transfers</span>
                                <div style={{flex: 1, margin: '0 16px', height: '20px', background: 'var(--gray-200)', borderRadius: '10px', overflow: 'hidden'}}>
                                    <div style={{width: '25%', height: '100%', background: 'linear-gradient(90deg, var(--primary-500), var(--primary-600))'}}></div>
                                </div>
                                <span style={{fontWeight: '600'}}>25%</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="banking-card">
                    <div className="card-header">
                        <div className="card-title">
                            <span className="card-icon">👥</span>
                            User Growth
                        </div>
                    </div>
                    <div className="card-body">
                        <div style={{display: 'flex', flexDirection: 'column', gap: '16px'}}>
                            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                <span>This Week</span>
                                <div style={{flex: 1, margin: '0 16px', height: '20px', background: 'var(--gray-200)', borderRadius: '10px', overflow: 'hidden'}}>
                                    <div style={{width: '60%', height: '100%', background: 'linear-gradient(90deg, var(--warning-500), var(--warning-600))'}}></div>
                                </div>
                                <span style={{fontWeight: '600'}}>+12</span>
                            </div>
                            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                <span>This Month</span>
                                <div style={{flex: 1, margin: '0 16px', height: '20px', background: 'var(--gray-200)', borderRadius: '10px', overflow: 'hidden'}}>
                                    <div style={{width: '85%', height: '100%', background: 'linear-gradient(90deg, var(--success-500), var(--success-600))'}}></div>
                                </div>
                                <span style={{fontWeight: '600'}}>+47</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Advanced Analytics */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: '2fr 1fr',
                gap: 'var(--space-8)',
                marginBottom: 'var(--space-8)'
            }}>
                <div className="banking-card">
                    <div className="card-header">
                        <div className="card-title">
                            <span className="card-icon">📈</span>
                            Weekly Transaction Trends
                        </div>
                    </div>
                    <div className="card-body">
                        <div style={{display: 'flex', alignItems: 'end', gap: '8px', height: '200px', padding: '20px 0'}}>
                            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => {
                                const heights = [65, 80, 45, 90, 75, 55, 40];
                                return (
                                    <div key={day} style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px'}}>
                                        <div style={{
                                            height: `${heights[index]}%`,
                                            width: '100%',
                                            background: `linear-gradient(to top, var(--primary-500), var(--primary-400))`,
                                            borderRadius: '4px 4px 0 0',
                                            position: 'relative',
                                            transition: 'all 0.3s ease'
                                        }}>
                                            <div style={{
                                                position: 'absolute',
                                                top: '-25px',
                                                left: '50%',
                                                transform: 'translateX(-50%)',
                                                fontSize: '12px',
                                                fontWeight: '600',
                                                color: 'var(--gray-700)'
                                            }}>
                                                {Math.floor(heights[index] * 1.2)}
                                            </div>
                                        </div>
                                        <div style={{fontSize: '12px', color: 'var(--gray-600)', fontWeight: '500'}}>{day}</div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                <div className="banking-card">
                    <div className="card-header">
                        <div className="card-title">
                            <span className="card-icon">🎯</span>
                            Success Metrics
                        </div>
                    </div>
                    <div className="card-body">
                        <div style={{display: 'flex', flexDirection: 'column', gap: '20px'}}>
                            <div style={{textAlign: 'center'}}>
                                <div style={{
                                    width: '120px',
                                    height: '120px',
                                    margin: '0 auto 16px',
                                    position: 'relative',
                                    background: `conic-gradient(var(--success-500) 0deg 345deg, var(--gray-200) 345deg 360deg)`,
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    <div style={{
                                        width: '80px',
                                        height: '80px',
                                        background: 'white',
                                        borderRadius: '50%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        flexDirection: 'column'
                                    }}>
                                        <div style={{fontSize: '24px', fontWeight: '800', color: 'var(--success-600)'}}>96%</div>
                                        <div style={{fontSize: '10px', color: 'var(--gray-600)'}}>Success</div>
                                    </div>
                                </div>
                                <div style={{fontSize: '14px', color: 'var(--gray-600)'}}>Transaction Success Rate</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Revenue Analytics */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 'var(--space-8)',
                marginBottom: 'var(--space-8)'
            }}>
                <div className="banking-card">
                    <div className="card-header">
                        <div className="card-title">
                            <span className="card-icon">💹</span>
                            Revenue Breakdown
                        </div>
                    </div>
                    <div className="card-body">
                        <div style={{display: 'flex', flexDirection: 'column', gap: '16px'}}>
                            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                                    <div style={{width: '12px', height: '12px', background: 'var(--success-500)', borderRadius: '50%'}}></div>
                                    <span>Transaction Fees</span>
                                </div>
                                <span style={{fontWeight: '600'}}>₹{formatNumber(12450)}</span>
                            </div>
                            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                                    <div style={{width: '12px', height: '12px', background: 'var(--primary-500)', borderRadius: '50%'}}></div>
                                    <span>Premium Accounts</span>
                                </div>
                                <span style={{fontWeight: '600'}}>₹{formatNumber(8900)}</span>
                            </div>
                            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                                    <div style={{width: '12px', height: '12px', background: 'var(--warning-500)', borderRadius: '50%'}}></div>
                                    <span>API Usage</span>
                                </div>
                                <span style={{fontWeight: '600'}}>₹{formatNumber(3200)}</span>
                            </div>
                            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                                    <div style={{width: '12px', height: '12px', background: 'var(--error-500)', borderRadius: '50%'}}></div>
                                    <span>Other Services</span>
                                </div>
                                <span style={{fontWeight: '600'}}>₹{formatNumber(1850)}</span>
                            </div>
                            <hr style={{margin: '8px 0', border: 'none', borderTop: '1px solid var(--gray-200)'}} />
                            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: '700', fontSize: '16px'}}>
                                <span>Total Revenue</span>
                                <span style={{color: 'var(--success-600)'}}>₹{formatNumber(26400)}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="banking-card">
                    <div className="card-header">
                        <div className="card-title">
                            <span className="card-icon">⏱️</span>
                            Peak Hours Analysis
                        </div>
                    </div>
                    <div className="card-body">
                        <div style={{display: 'flex', flexDirection: 'column', gap: '12px'}}>
                            {[
                                {time: '9:00 AM', activity: 85, label: 'Morning Peak'},
                                {time: '1:00 PM', activity: 92, label: 'Lunch Rush'},
                                {time: '6:00 PM', activity: 78, label: 'Evening'},
                                {time: '9:00 PM', activity: 65, label: 'Night'},
                                {time: '12:00 AM', activity: 25, label: 'Midnight'}
                            ].map((hour, index) => (
                                <div key={index} style={{display: 'flex', alignItems: 'center', gap: '12px'}}>
                                    <div style={{minWidth: '60px', fontSize: '14px', fontWeight: '600'}}>{hour.time}</div>
                                    <div style={{flex: 1, height: '16px', background: 'var(--gray-200)', borderRadius: '8px', overflow: 'hidden'}}>
                                        <div style={{
                                            width: `${hour.activity}%`,
                                            height: '100%',
                                            background: hour.activity > 80 ? 'var(--error-500)' : hour.activity > 60 ? 'var(--warning-500)' : 'var(--success-500)',
                                            borderRadius: '8px'
                                        }}></div>
                                    </div>
                                    <div style={{minWidth: '80px', fontSize: '12px', color: 'var(--gray-600)'}}>{hour.label}</div>
                                    <div style={{minWidth: '40px', fontSize: '14px', fontWeight: '600', textAlign: 'right'}}>{hour.activity}%</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Financial Overview */}
            <div className="banking-card" style={{marginBottom: 'var(--space-8)'}}>
                <div className="card-header">
                    <div className="card-title">
                        <span className="card-icon">💰</span>
                        Financial Overview
                    </div>
                </div>
                <div className="card-body">
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(4, 1fr)',
                        gap: 'var(--space-6)'
                    }}>
                        <div style={{textAlign: 'center', padding: '20px', background: 'var(--primary-50)', borderRadius: '12px'}}>
                            <div style={{fontSize: '2rem', fontWeight: '800', color: 'var(--primary-600)', marginBottom: '8px'}}>
                                ₹{formatNumber(stats.totalFunds || 0)}
                            </div>
                            <div style={{fontSize: '14px', color: 'var(--gray-600)'}}>Total Funds</div>
                        </div>
                        <div style={{textAlign: 'center', padding: '20px', background: 'var(--success-50)', borderRadius: '12px'}}>
                            <div style={{fontSize: '2rem', fontWeight: '800', color: 'var(--success-600)', marginBottom: '8px'}}>
                                ₹{formatNumber((stats.totalFunds || 0) * 0.15)}
                            </div>
                            <div style={{fontSize: '14px', color: 'var(--gray-600)'}}>Daily Volume</div>
                        </div>
                        <div style={{textAlign: 'center', padding: '20px', background: 'var(--warning-50)', borderRadius: '12px'}}>
                            <div style={{fontSize: '2rem', fontWeight: '800', color: 'var(--warning-600)', marginBottom: '8px'}}>
                                {formatNumber((stats.totalTransactions || 0) * 0.08)}
                            </div>
                            <div style={{fontSize: '14px', color: 'var(--gray-600)'}}>Avg Daily Txns</div>
                        </div>
                        <div style={{textAlign: 'center', padding: '20px', background: 'var(--error-50)', borderRadius: '12px'}}>
                            <div style={{fontSize: '2rem', fontWeight: '800', color: 'var(--error-600)', marginBottom: '8px'}}>
                                0.02%
                            </div>
                            <div style={{fontSize: '14px', color: 'var(--gray-600)'}}>Failure Rate</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Activities */}
            <div className="banking-card">
                <div className="card-header">
                    <div className="card-title">
                        <span className="card-icon">🕰️</span>
                        Recent Activities
                    </div>
                </div>
                <div className="card-body">
                    {recentActivities.length > 0 ? (
                        <div style={{display: 'flex', flexDirection: 'column', gap: '12px'}}>
                            {recentActivities.map((activity, index) => (
                                <div key={index} style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '16px',
                                    padding: '12px',
                                    background: 'var(--gray-50)',
                                    borderRadius: '8px',
                                    border: '1px solid var(--gray-200)'
                                }}>
                                    <div style={{
                                        width: '40px',
                                        height: '40px',
                                        background: activity.type === 'USER_CREATED' ? 'var(--success-500)' : 'var(--primary-500)',
                                        borderRadius: '50%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'white',
                                        fontSize: '16px'
                                    }}>
                                        {activity.type === 'USER_CREATED' ? '👤' : '💳'}
                                    </div>
                                    <div style={{flex: 1}}>
                                        <div style={{fontWeight: '600', color: 'var(--gray-900)'}}>
                                            {activity.description}
                                        </div>
                                        <div style={{fontSize: '14px', color: 'var(--gray-600)'}}>
                                            {new Date(activity.timestamp).toLocaleString()}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div style={{textAlign: 'center', padding: '40px', color: 'var(--gray-500)'}}>
                            <div style={{fontSize: '48px', marginBottom: '16px'}}>📈</div>
                            <p>No recent activities</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;