import React, { useState } from 'react';
import { sendMessageRequest } from '../utils/api';
import './MessageRequestModal.css';

const MessageRequestModal = ({ isOpen, onClose, receiverEmail, onSuccess }) => {
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!message.trim()) return;

        setLoading(true);
        try {
            await sendMessageRequest(receiverEmail, message);
            onSuccess();
            onClose();
            setMessage('');
        } catch (error) {
            console.error('Error sending message request:', error);
            alert('Failed to send message request');
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div className="modal-header">
                    <h3>Send Message Request</h3>
                    <button className="close-button" onClick={onClose}>×</button>
                </div>
                
                <div className="modal-body">
                    <p>Send a message request to <strong>{receiverEmail}</strong></p>
                    <form onSubmit={handleSubmit}>
                        <textarea
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Write your message..."
                            className="message-textarea"
                            rows="4"
                            required
                        />
                        <div className="modal-actions">
                            <button type="button" onClick={onClose} className="cancel-button">
                                Cancel
                            </button>
                            <button type="submit" disabled={loading} className="send-button">
                                {loading ? 'Sending...' : 'Send Request'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default MessageRequestModal;