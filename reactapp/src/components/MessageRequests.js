import React, { useState, useEffect } from 'react';
import { getPendingMessageRequests, respondToMessageRequest } from '../utils/api';
import './MessageRequests.css';

const MessageRequests = () => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchRequests();
    }, []);

    const fetchRequests = async () => {
        try {
            const response = await getPendingMessageRequests();
            setRequests(response.data);
        } catch (error) {
            console.error('Error fetching message requests:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleResponse = async (requestId, accept) => {
        try {
            await respondToMessageRequest(requestId, accept);
            setRequests(requests.filter(req => req.id !== requestId));
        } catch (error) {
            console.error('Error responding to message request:', error);
            alert('Failed to respond to message request');
        }
    };

    if (loading) {
        return <div className="requests-loading">Loading message requests...</div>;
    }

    if (requests.length === 0) {
        return (
            <div className="no-requests">
                <h3>No Message Requests</h3>
                <p>You don't have any pending message requests.</p>
            </div>
        );
    }

    return (
        <div className="message-requests">
            <h2>Message Requests</h2>
            <div className="requests-list">
                {requests.map((request) => (
                    <div key={request.id} className="request-card">
                        <div className="request-header">
                            <strong>{request.sender.email}</strong>
                            <span className="request-time">
                                {new Date(request.createdAt).toLocaleDateString()}
                            </span>
                        </div>
                        <div className="request-message">
                            {request.message}
                        </div>
                        <div className="request-actions">
                            <button 
                                className="decline-button"
                                onClick={() => handleResponse(request.id, false)}
                            >
                                Decline
                            </button>
                            <button 
                                className="accept-button"
                                onClick={() => handleResponse(request.id, true)}
                            >
                                Accept
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MessageRequests;