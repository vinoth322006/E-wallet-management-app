import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import './NewsPage.css';

const NewsPage = () => {
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [page, setPage] = useState(0);
    const [hasMore, setHasMore] = useState(true);

    useEffect(() => {
        fetchNews();
    }, []);

    const fetchNews = async (pageNum = 0) => {
        try {
            const response = await api.get(`/api/news?page=${pageNum}&size=10`);
            const newsData = response.data.content;
            
            if (pageNum === 0) {
                setNews(newsData);
            } else {
                setNews(prev => [...prev, ...newsData]);
            }
            
            setHasMore(!response.data.last);
            setPage(pageNum);
        } catch (error) {
            console.error('Error fetching news:', error);
        } finally {
            setLoading(false);
        }
    };

    const refreshNews = async () => {
        setRefreshing(true);
        try {
            await api.post('/api/news/refresh');
            setTimeout(() => {
                fetchNews(0);
                setRefreshing(false);
            }, 2000);
        } catch (error) {
            console.error('Error refreshing news:', error);
            setRefreshing(false);
        }
    };

    const loadMore = () => {
        if (!loading && hasMore) {
            fetchNews(page + 1);
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    if (loading && news.length === 0) {
        return (
            <div className="news-page">
                <div className="loading">
                    <div className="loading-spinner"></div>
                    <p>Loading fintech news...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="news-page">
            <div className="news-header">
                <div>
                    <h1>📰 Fintech News</h1>
                    <p>Stay updated with the latest fintech and financial technology news</p>
                </div>
                <button 
                    className="refresh-btn"
                    onClick={refreshNews}
                    disabled={refreshing}
                >
                    {refreshing ? (
                        <>
                            <div className="loading-spinner small"></div>
                            Refreshing...
                        </>
                    ) : (
                        <>
                            🔄 Refresh News
                        </>
                    )}
                </button>
            </div>

            <div className="news-grid">
                {news.map((article, index) => (
                    <div key={article.id || index} className="news-card">
                        <div className="news-image">
                            <img 
                                src={article.imageUrl || 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=200&fit=crop'} 
                                alt={article.title}
                                onError={(e) => {
                                    e.target.src = 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=200&fit=crop';
                                }}
                                loading="lazy"
                            />
                            <div className="news-source">{article.source}</div>
                        </div>
                        
                        <div className="news-content">
                            <h3 className="news-title">{article.title}</h3>
                            <p className="news-description">{article.description}</p>
                            
                            <div className="news-footer">
                                <span className="news-date">
                                    {formatDate(article.publishedAt || article.createdAt)}
                                </span>
                                <a 
                                    href={article.url} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="read-more-btn"
                                >
                                    Read More →
                                </a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {hasMore && (
                <div className="load-more-container">
                    <button 
                        className="load-more-btn"
                        onClick={loadMore}
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <div className="loading-spinner small"></div>
                                Loading...
                            </>
                        ) : (
                            'Load More News'
                        )}
                    </button>
                </div>
            )}

            {news.length === 0 && !loading && (
                <div className="no-news">
                    <h3>No news available</h3>
                    <p>Click refresh to fetch the latest fintech news</p>
                </div>
            )}
        </div>
    );
};

export default NewsPage;