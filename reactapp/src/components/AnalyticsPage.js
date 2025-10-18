import React, { useState, useEffect, useCallback } from 'react';
import { getAnalytics } from '../utils/api';
import { formatCurrency, formatNumber, CURRENCY_CONFIG } from '../utils/currency';
import '../styles/analytics.css';

const AnalyticsPage = () => {
    const [analytics, setAnalytics] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [refreshing, setRefreshing] = useState(false);
    const [activeChart, setActiveChart] = useState('weekly');

    const fetchAnalytics = useCallback(async () => {
        try {
            setError('');
            const response = await getAnalytics();
            setAnalytics(response.data || {});
        } catch (error) {
            console.error('Analytics fetch error:', error);
            setError('Failed to fetch analytics data. Please try again.');
            // Set default empty analytics to prevent crashes
            setAnalytics({
                transactionsByType: { deposits: 0, transfers: 0 },
                volumeByType: { totalDeposits: 0, totalTransfers: 0 },
                recentActivity: { transactionsLast7Days: 0 }
            });
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        fetchAnalytics();
    }, [fetchAnalytics]);

    const handleRefresh = async () => {
        setRefreshing(true);
        await fetchAnalytics();
    };



    const getPercentage = (value, total) => {
        if (!total || total === 0) return 0;
        return Math.round((value / total) * 100);
    };

    if (loading) {
        return (
            <div className="page-container">
                <div className="loading-state">
                    <div className="loading-spinner"></div>
                    <p>Loading analytics data...</p>
                </div>
            </div>
        );
    }

    const totalTransactions = (analytics.transactionsByType?.deposits || 0) + (analytics.transactionsByType?.transfers || 0);
    const totalVolume = (analytics.volumeByType?.totalDeposits || 0) + (analytics.volumeByType?.totalTransfers || 0);
    
    const maxWeeklyTransactions = analytics.weeklyTrends ? Math.max(...analytics.weeklyTrends.map(d => d.transactions)) : 1;
    const maxMonthlyTransactions = analytics.monthlyData ? Math.max(...analytics.monthlyData.map(m => m.transactions)) : 1;
    const maxPeakActivity = analytics.peakHours ? Math.max(...analytics.peakHours.map(h => h.activity)) : 1;

    return (
        <div className="page-container">
            <div className="page-header">
                <div className="page-title-section">
                    <h1 className="page-title">📊 Analytics Dashboard</h1>
                    <p className="page-subtitle">System performance and transaction insights</p>
                </div>
                <div className="page-actions">
                    <button 
                        className="btn btn-secondary" 
                        onClick={handleRefresh}
                        disabled={refreshing}
                    >
                        {refreshing ? '🔄 Refreshing...' : '🔄 Refresh'}
                    </button>
                </div>
            </div>

            {error && (
                <div className="alert alert-error">
                    <strong>⚠️ Error:</strong> {error}
                </div>
            )}

            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon">📊</div>
                    <div className="stat-content">
                        <div className="stat-label">Total Deposits</div>
                        <div className="stat-value">{formatNumber(analytics.transactionsByType?.deposits || 0)}</div>
                        <div className="stat-description">Completed deposits</div>
                    </div>
                    <div className="stat-trend positive">+12%</div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon">🔄</div>
                    <div className="stat-content">
                        <div className="stat-label">Total Transfers</div>
                        <div className="stat-value">{formatNumber(analytics.transactionsByType?.transfers || 0)}</div>
                        <div className="stat-description">Completed transfers</div>
                    </div>
                    <div className="stat-trend positive">+8%</div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon">💰</div>
                    <div className="stat-content">
                        <div className="stat-label">Success Rate</div>
                        <div className="stat-value">{analytics.successRate || 0}%</div>
                        <div className="stat-description">Transaction success</div>
                    </div>
                    <div className="stat-trend positive">+2%</div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon">👥</div>
                    <div className="stat-content">
                        <div className="stat-label">Active Users</div>
                        <div className="stat-value">{formatNumber(analytics.userBehavior?.activeUsers || 0)}</div>
                        <div className="stat-description">{analytics.userBehavior?.activePercentage || 0}% of total</div>
                    </div>
                    <div className="stat-trend positive">+5%</div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon">💵</div>
                    <div className="stat-content">
                        <div className="stat-label">Total Revenue</div>
                        <div className="stat-value">{formatCurrency(analytics.revenue?.total || 0)}</div>
                        <div className="stat-description">Platform earnings</div>
                    </div>
                    <div className="stat-trend positive">+18%</div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon">📈</div>
                    <div className="stat-content">
                        <div className="stat-label">Avg per User</div>
                        <div className="stat-value">{analytics.userBehavior?.avgTransactionsPerUser?.toFixed(1) || 0}</div>
                        <div className="stat-description">Transactions per user</div>
                    </div>
                    <div className="stat-trend positive">+3%</div>
                </div>
            </div>

            <div className="dashboard-grid">
                <div className="card">
                    <div className="card-header">
                        <div className="card-icon-header">🎯</div>
                        <h3 className="card-title">Transaction Distribution</h3>
                    </div>
                    <div className="card-body">
                        {totalTransactions > 0 ? (
                            <div className="donut-chart-container">
                                <div className="donut-chart">
                                    <svg width="200" height="200" viewBox="0 0 200 200">
                                        <circle cx="100" cy="100" r="80" fill="none" stroke="#f3f4f6" strokeWidth="20"/>
                                        <circle 
                                            cx="100" cy="100" r="80" 
                                            fill="none" 
                                            stroke="#3b82f6" 
                                            strokeWidth="20"
                                            strokeDasharray={`${(getPercentage(analytics.transactionsByType?.deposits || 0, totalTransactions) * 502.65) / 100} 502.65`}
                                            strokeDashoffset="125.66"
                                            transform="rotate(-90 100 100)"
                                        />
                                        <circle 
                                            cx="100" cy="100" r="80" 
                                            fill="none" 
                                            stroke="#10b981" 
                                            strokeWidth="20"
                                            strokeDasharray={`${(getPercentage(analytics.transactionsByType?.transfers || 0, totalTransactions) * 502.65) / 100} 502.65`}
                                            strokeDashoffset={`${125.66 - (getPercentage(analytics.transactionsByType?.deposits || 0, totalTransactions) * 502.65) / 100}`}
                                            transform="rotate(-90 100 100)"
                                        />
                                        <text x="100" y="95" textAnchor="middle" className="donut-center-text">{totalTransactions}</text>
                                        <text x="100" y="110" textAnchor="middle" className="donut-center-label">Total</text>
                                    </svg>
                                </div>
                                <div className="donut-legend">
                                    <div className="legend-item">
                                        <div className="legend-color deposits"></div>
                                        <span>Deposits ({getPercentage(analytics.transactionsByType?.deposits || 0, totalTransactions)}%)</span>
                                    </div>
                                    <div className="legend-item">
                                        <div className="legend-color transfers"></div>
                                        <span>Transfers ({getPercentage(analytics.transactionsByType?.transfers || 0, totalTransactions)}%)</span>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="empty-state">
                                <p>📊 No transaction data available</p>
                            </div>
                        )}
                    </div>
                </div>

                <div className="card">
                    <div className="card-header">
                        <div className="card-icon-header">📈</div>
                        <h3 className="card-title">Performance Metrics</h3>
                    </div>
                    <div className="card-body">
                        <div className="metrics-grid">
                            <div className="metric-circle">
                                <div className="circle-progress" data-percentage="{analytics.successRate || 0}">
                                    <svg width="120" height="120">
                                        <circle cx="60" cy="60" r="50" fill="none" stroke="#f3f4f6" strokeWidth="8"/>
                                        <circle 
                                            cx="60" cy="60" r="50" 
                                            fill="none" 
                                            stroke="#10b981" 
                                            strokeWidth="8"
                                            strokeDasharray="314.16"
                                            strokeDashoffset={`${314.16 - (314.16 * (analytics.successRate || 0)) / 100}`}
                                            transform="rotate(-90 60 60)"
                                        />
                                    </svg>
                                    <div className="circle-text">
                                        <div className="circle-value">{analytics.successRate || 0}%</div>
                                        <div className="circle-label">Success</div>
                                    </div>
                                </div>
                            </div>
                            <div className="metric-circle">
                                <div className="circle-progress">
                                    <svg width="120" height="120">
                                        <circle cx="60" cy="60" r="50" fill="none" stroke="#f3f4f6" strokeWidth="8"/>
                                        <circle 
                                            cx="60" cy="60" r="50" 
                                            fill="none" 
                                            stroke="#3b82f6" 
                                            strokeWidth="8"
                                            strokeDasharray="314.16"
                                            strokeDashoffset={`${314.16 - (314.16 * (analytics.userBehavior?.activePercentage || 0)) / 100}`}
                                            transform="rotate(-90 60 60)"
                                        />
                                    </svg>
                                    <div className="circle-text">
                                        <div className="circle-value">{analytics.userBehavior?.activePercentage || 0}%</div>
                                        <div className="circle-label">Active</div>
                                    </div>
                                </div>
                            </div>
                            <div className="metric-bars">
                                <div className="bar-item">
                                    <div className="bar-label">Deposits</div>
                                    <div className="bar-container">
                                        <div className="bar-fill deposits" style={{ width: `${getPercentage(analytics.volumeByType?.totalDeposits || 0, totalVolume)}%` }}></div>
                                    </div>
                                    <div className="bar-value">{formatCurrency(analytics.volumeByType?.totalDeposits || 0)}</div>
                                </div>
                                <div className="bar-item">
                                    <div className="bar-label">Transfers</div>
                                    <div className="bar-container">
                                        <div className="bar-fill transfers" style={{ width: `${getPercentage(analytics.volumeByType?.totalTransfers || 0, totalVolume)}%` }}></div>
                                    </div>
                                    <div className="bar-value">{formatCurrency(analytics.volumeByType?.totalTransfers || 0)}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="card-header">
                        <div className="card-icon-header">📈</div>
                        <h3 className="card-title">Trends Analysis</h3>
                        <div style={{ display: 'flex', gap: '8px' }}>
                            <button 
                                onClick={() => setActiveChart('weekly')}
                                style={{
                                    padding: '6px 12px',
                                    border: 'none',
                                    borderRadius: '4px',
                                    background: activeChart === 'weekly' ? '#3b82f6' : '#f3f4f6',
                                    color: activeChart === 'weekly' ? 'white' : '#6b7280',
                                    cursor: 'pointer',
                                    fontSize: '12px'
                                }}
                            >
                                Weekly
                            </button>
                            <button 
                                onClick={() => setActiveChart('monthly')}
                                style={{
                                    padding: '6px 12px',
                                    border: 'none',
                                    borderRadius: '4px',
                                    background: activeChart === 'monthly' ? '#3b82f6' : '#f3f4f6',
                                    color: activeChart === 'monthly' ? 'white' : '#6b7280',
                                    cursor: 'pointer',
                                    fontSize: '12px'
                                }}
                            >
                                Monthly
                            </button>
                        </div>
                    </div>
                    <div className="card-body">
                        {activeChart === 'weekly' && analytics.weeklyTrends && (
                            <div className="trend-chart">
                                {analytics.weeklyTrends.map((day, index) => (
                                    <div key={index} className="trend-bar">
                                        <div className="trend-label">{day.day}</div>
                                        <div className="trend-bar-container">
                                            <div 
                                                className="trend-bar-fill"
                                                style={{
                                                    height: `${Math.max(10, (day.transactions / Math.max(...analytics.weeklyTrends.map(d => d.transactions))) * 100)}%`
                                                }}
                                            ></div>
                                        </div>
                                        <div className="trend-value">{day.transactions}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                        {activeChart === 'monthly' && analytics.monthlyData && (
                            <div className="trend-chart">
                                {analytics.monthlyData.map((month, index) => (
                                    <div key={index} className="trend-bar">
                                        <div className="trend-label">{month.month}</div>
                                        <div className="trend-bar-container">
                                            <div 
                                                className="trend-bar-fill monthly"
                                                style={{
                                                    height: `${Math.max(10, (month.transactions / Math.max(...analytics.monthlyData.map(m => m.transactions))) * 100)}%`
                                                }}
                                            ></div>
                                        </div>
                                        <div className="trend-value">{month.transactions}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                <div className="card">
                    <div className="card-header">
                        <div className="card-icon-header">🕐</div>
                        <h3 className="card-title">Peak Hours</h3>
                    </div>
                    <div className="card-body">
                        <div className="peak-hours">
                            {analytics.peakHours?.map((hour, index) => (
                                <div key={index} className="peak-hour-item">
                                    <div className="peak-time">{hour.time}</div>
                                    <div className="peak-bar">
                                        <div 
                                            className="peak-fill"
                                            style={{
                                                width: `${Math.max(5, (hour.activity / Math.max(...analytics.peakHours.map(h => h.activity))) * 100)}%`
                                            }}
                                        ></div>
                                    </div>
                                    <div className="peak-activity">{hour.activity}</div>
                                    <div className="peak-label">{hour.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="card-header">
                        <div className="card-icon-header">💰</div>
                        <h3 className="card-title">Revenue Streams</h3>
                    </div>
                    <div className="card-body">
                        {analytics.revenue && (
                            <div className="revenue-visual">
                                <div className="revenue-chart">
                                    <div className="revenue-stack">
                                        <div className="stack-item transaction-fees" style={{ height: '85%' }}>
                                            <span className="stack-label">Transaction Fees</span>
                                            <span className="stack-value">{formatCurrency(analytics.revenue.transactionFees || 0)}</span>
                                        </div>
                                        <div className="stack-item premium-fees" style={{ height: '10%' }}>
                                            <span className="stack-label">Premium</span>
                                        </div>
                                        <div className="stack-item api-fees" style={{ height: '3%' }}>
                                            <span className="stack-label">API</span>
                                        </div>
                                        <div className="stack-item other-fees" style={{ height: '2%' }}>
                                            <span className="stack-label">Other</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="revenue-details">
                                    <div className="revenue-item">
                                        <div className="revenue-dot transaction"></div>
                                        <div className="revenue-info">
                                            <div className="revenue-name">Transaction Fees</div>
                                            <div className="revenue-amount">{formatCurrency(analytics.revenue.transactionFees || 0)}</div>
                                        </div>
                                        <div className="revenue-percent">85%</div>
                                    </div>
                                    <div className="revenue-item">
                                        <div className="revenue-dot premium"></div>
                                        <div className="revenue-info">
                                            <div className="revenue-name">Premium Fees</div>
                                            <div className="revenue-amount">{formatCurrency(analytics.revenue.premiumFees || 0)}</div>
                                        </div>
                                        <div className="revenue-percent">10%</div>
                                    </div>
                                    <div className="revenue-item">
                                        <div className="revenue-dot api"></div>
                                        <div className="revenue-info">
                                            <div className="revenue-name">API Fees</div>
                                            <div className="revenue-amount">{formatCurrency(analytics.revenue.apiFees || 0)}</div>
                                        </div>
                                        <div className="revenue-percent">3%</div>
                                    </div>
                                    <div className="revenue-item">
                                        <div className="revenue-dot other"></div>
                                        <div className="revenue-info">
                                            <div className="revenue-name">Other</div>
                                            <div className="revenue-amount">{formatCurrency(analytics.revenue.otherFees || 0)}</div>
                                        </div>
                                        <div className="revenue-percent">2%</div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
                <div className="card">
                    <div className="card-header">
                        <div className="card-icon-header">🌊</div>
                        <h3 className="card-title">Activity Heatmap</h3>
                    </div>
                    <div className="card-body">
                        <div className="heatmap-container">
                            <div className="heatmap-grid">
                                {Array.from({ length: 7 }, (_, day) => (
                                    <div key={day} className="heatmap-day">
                                        <div className="day-label">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][day]}</div>
                                        {Array.from({ length: 24 }, (_, hour) => {
                                            const activity = Math.floor(Math.random() * 4) + 1;
                                            return (
                                                <div 
                                                    key={hour} 
                                                    className={`heatmap-cell activity-${activity}`}
                                                    title={`${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][day]} ${hour}:00 - ${activity * 25}% activity`}
                                                ></div>
                                            );
                                        })}
                                    </div>
                                ))}
                            </div>
                            <div className="heatmap-legend">
                                <span>Less</span>
                                <div className="legend-scale">
                                    <div className="scale-item activity-1"></div>
                                    <div className="scale-item activity-2"></div>
                                    <div className="scale-item activity-3"></div>
                                    <div className="scale-item activity-4"></div>
                                </div>
                                <span>More</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="card-header">
                        <div className="card-icon-header">⚡</div>
                        <h3 className="card-title">Real-time Metrics</h3>
                    </div>
                    <div className="card-body">
                        <div className="realtime-metrics">
                            <div className="metric-gauge">
                                <div className="gauge-container">
                                    <svg width="150" height="100" viewBox="0 0 150 100">
                                        <path d="M 20 80 A 55 55 0 0 1 130 80" fill="none" stroke="#f3f4f6" strokeWidth="8"/>
                                        <path 
                                            d="M 20 80 A 55 55 0 0 1 130 80" 
                                            fill="none" 
                                            stroke="#3b82f6" 
                                            strokeWidth="8"
                                            strokeDasharray="173"
                                            strokeDashoffset={`${173 - (173 * 75) / 100}`}
                                        />
                                        <circle cx="75" cy="80" r="3" fill="#1f2937"/>
                                        <line 
                                            x1="75" y1="80" 
                                            x2={75 + 40 * Math.cos((75 * Math.PI) / 100 - Math.PI)} 
                                            y2={80 + 40 * Math.sin((75 * Math.PI) / 100 - Math.PI)} 
                                            stroke="#1f2937" 
                                            strokeWidth="2"
                                        />
                                    </svg>
                                    <div className="gauge-value">75%</div>
                                    <div className="gauge-label">System Load</div>
                                </div>
                            </div>
                            <div className="pulse-indicators">
                                <div className="pulse-item">
                                    <div className="pulse-dot active"></div>
                                    <span>API Status</span>
                                </div>
                                <div className="pulse-item">
                                    <div className="pulse-dot active"></div>
                                    <span>Database</span>
                                </div>
                                <div className="pulse-item">
                                    <div className="pulse-dot warning"></div>
                                    <span>Cache</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AnalyticsPage;