import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { getChatMessages, sendMessage, canSendDirectMessage } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import MessageRequestModal from './MessageRequestModal';
import './ChatWindow.css';

const ChatWindow = () => {
    const { friendEmail } = useParams();
    const { user } = useAuth();
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [loading, setLoading] = useState(true);
    const [canSendDirect, setCanSendDirect] = useState(false);
    const [showRequestModal, setShowRequestModal] = useState(false);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        checkCanSendDirect();
        fetchMessages();
        const interval = setInterval(fetchMessages, 2000);
        return () => clearInterval(interval);
    }, [friendEmail]);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const checkCanSendDirect = async () => {
        try {
            const response = await canSendDirectMessage(friendEmail);
            setCanSendDirect(response.data);
        } catch (error) {
            console.error('Error checking message permission:', error);
            setCanSendDirect(false);
        }
    };

    const fetchMessages = async () => {
        if (!canSendDirect) {
            setLoading(false);
            return;
        }
        
        try {
            const response = await getChatMessages(friendEmail);
            setMessages(response.data);
        } catch (error) {
            console.error('Error fetching messages:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!newMessage.trim()) return;

        if (!canSendDirect) {
            setShowRequestModal(true);
            return;
        }

        try {
            await sendMessage(friendEmail, newMessage);
            setNewMessage('');
            fetchMessages();
        } catch (error) {
            console.error('Error sending message:', error);
        }
    };

    const handleRequestSuccess = () => {
        alert('Message request sent successfully!');
    };

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    if (loading) {
        return (
            <div className="chat-window">
                <div className="chat-loading">Loading chat...</div>
            </div>
        );
    }

    if (!canSendDirect && messages.length === 0) {
        return (
            <div className="chat-window">
                <div className="chat-header">
                    <h3>Chat with {friendEmail}</h3>
                </div>
                
                <div className="chat-messages">
                    <div className="no-chat-permission">
                        <p>You need to send a message request to start chatting with {friendEmail}</p>
                        <button 
                            className="request-button"
                            onClick={() => setShowRequestModal(true)}
                        >
                            Send Message Request
                        </button>
                    </div>
                </div>
                
                <MessageRequestModal
                    isOpen={showRequestModal}
                    onClose={() => setShowRequestModal(false)}
                    receiverEmail={friendEmail}
                    onSuccess={handleRequestSuccess}
                />
            </div>
        );
    }

    return (
        <div className="chat-window">
            <div className="chat-header">
                <h3>Chat with {friendEmail}</h3>
            </div>
            
            <div className="chat-messages">
                {messages.map((message) => (
                    <div 
                        key={message.id} 
                        className={`message ${message.sender.email === user.email ? 'sent' : 'received'}`}
                    >
                        <div className="message-content">{message.content}</div>
                        <div className="message-time">
                            {new Date(message.timestamp).toLocaleTimeString()}
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSendMessage} className="chat-input">
                <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder={canSendDirect ? "Type a message..." : "Send a message request..."}
                    className="message-input"
                />
                <button type="submit" className="send-button">
                    {canSendDirect ? 'Send' : 'Request'}
                </button>
            </form>
            
            <MessageRequestModal
                isOpen={showRequestModal}
                onClose={() => setShowRequestModal(false)}
                receiverEmail={friendEmail}
                onSuccess={handleRequestSuccess}
            />
        </div>
    );
};

export default ChatWindow;