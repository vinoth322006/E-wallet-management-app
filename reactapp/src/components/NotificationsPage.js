import React, { useState, useEffect, useCallback } from 'react';
import { getNotifications, markNotificationAsRead, getUnreadCount } from '../utils/api';

const NotificationsPage = () => {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [currentPage, setCurrentPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [unreadCount, setUnreadCount] = useState(0);

    const fetchNotifications = useCallback(async () => {
        try {
            const response = await getNotifications({ page: currentPage, size: 10 });
            setNotifications(response.data.content || []);
            setTotalPages(response.data.totalPages || 0);
        } catch (error) {
            setError('Failed to fetch notifications');
        } finally {
            setLoading(false);
        }
    }, [currentPage]);

    const fetchUnreadCount = useCallback(async () => {
        try {
            const response = await getUnreadCount();
            setUnreadCount(response.data || 0);
        } catch (error) {
            console.error('Failed to fetch unread count');
        }
    }, []);

    useEffect(() => {
        fetchNotifications();
        fetchUnreadCount();
    }, [fetchNotifications, fetchUnreadCount]);

    const handleMarkAsRead = async (notificationId) => {
        try {
            await markNotificationAsRead(notificationId);
            setNotifications(notifications.map(n => 
                n.notificationId === notificationId ? { ...n, read: true } : n
            ));
            fetchUnreadCount();
        } catch (error) {
            setError('Failed to mark notification as read');
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getNotificationIcon = (type) => {
        switch (type) {
            case 'SUCCESS': return '✅';
            case 'INFO': return 'ℹ️';
            case 'WARNING': return '⚠️';
            case 'ERROR': return '❌';
            default: return '📢';
        }
    };

    if (loading) {
        return (
            <div className="loading">
                <div className="loading-spinner"></div>
                <p>Loading notifications...</p>
            </div>
        );
    }

    return (
        <div className="page-container fade-in">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Notifications</h1>
                    <p className="page-subtitle">
                        Stay updated with your account activity
                        {unreadCount > 0 && (
                            <span style={{
                                background: 'var(--error-500)',
                                color: 'white',
                                padding: 'var(--space-1) var(--space-2)',
                                borderRadius: 'var(--radius-full)',
                                fontSize: 'var(--text-xs)',
                                fontWeight: '600',
                                marginLeft: 'var(--space-2)'
                            }}>
                                {unreadCount} unread
                            </span>
                        )}
                    </p>
                </div>
            </div>

            {error && <div className="alert alert-error">{error}</div>}

            <div className="banking-card">
                <div className="card-header">
                    <div className="card-title">
                        <span className="card-icon">🔔</span>
                        Recent Notifications
                    </div>
                </div>
                <div className="card-body">
                    {notifications.length > 0 ? (
                        <div style={{display: 'flex', flexDirection: 'column', gap: 'var(--space-4)'}}>
                            {notifications.map((notification) => (
                                <div 
                                    key={notification.notificationId} 
                                    style={{
                                        padding: 'var(--space-5)',
                                        background: notification.read ? 'white' : 'var(--primary-50)',
                                        borderRadius: 'var(--radius-lg)',
                                        border: `1px solid ${notification.read ? 'var(--gray-200)' : 'var(--primary-200)'}`,
                                        display: 'flex',
                                        gap: 'var(--space-4)',
                                        alignItems: 'flex-start'
                                    }}
                                >
                                    <div style={{
                                        fontSize: 'var(--text-2xl)',
                                        flexShrink: 0
                                    }}>
                                        {getNotificationIcon(notification.type)}
                                    </div>
                                    <div style={{flex: 1}}>
                                        <div style={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'flex-start',
                                            marginBottom: 'var(--space-2)'
                                        }}>
                                            <h4 style={{
                                                fontSize: 'var(--text-lg)',
                                                fontWeight: '600',
                                                color: 'var(--gray-900)',
                                                margin: 0
                                            }}>
                                                {notification.title || 'Notification'}
                                            </h4>
                                            <span style={{
                                                fontSize: 'var(--text-sm)',
                                                color: 'var(--gray-500)',
                                                flexShrink: 0,
                                                marginLeft: 'var(--space-4)'
                                            }}>
                                                {formatDate(notification.createdAt)}
                                            </span>
                                        </div>
                                        <p style={{
                                            color: 'var(--gray-700)',
                                            margin: '0 0 var(--space-3) 0',
                                            lineHeight: '1.5'
                                        }}>
                                            {notification.message || 'No message content'}
                                        </p>
                                        {!notification.read && (
                                            <button 
                                                onClick={() => handleMarkAsRead(notification.notificationId)}
                                                className="btn btn-sm btn-primary"
                                            >
                                                Mark as read
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state">
                            <div className="empty-icon">🔔</div>
                            <p className="empty-text">No notifications yet</p>
                            <p style={{
                                fontSize: 'var(--text-sm)',
                                color: 'var(--gray-600)',
                                marginTop: 'var(--space-2)'
                            }}>
                                You'll receive notifications about your account activity here
                            </p>
                        </div>
                    )}

                    {totalPages > 1 && (
                        <div style={{
                            padding: 'var(--space-6) 0 0 0',
                            borderTop: '1px solid var(--gray-200)',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginTop: 'var(--space-6)'
                        }}>
                            <div style={{
                                fontSize: 'var(--text-sm)',
                                color: 'var(--gray-600)'
                            }}>
                                Page {currentPage + 1} of {totalPages}
                            </div>
                            <div style={{
                                display: 'flex',
                                gap: 'var(--space-2)'
                            }}>
                                <button
                                    className="btn btn-secondary btn-sm"
                                    onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
                                    disabled={currentPage === 0}
                                >
                                    ← Previous
                                </button>
                                <button
                                    className="btn btn-secondary btn-sm"
                                    onClick={() => setCurrentPage(Math.min(totalPages - 1, currentPage + 1))}
                                    disabled={currentPage >= totalPages - 1}
                                >
                                    Next →
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default NotificationsPage;