import React, { useState, useEffect } from 'react';
import { getFriends, addFriend, removeFriend, transferToFriend, sendMessage, getChatMessages, sendMessageRequest, getPendingMessageRequests, respondToMessageRequest } from '../utils/api';
import { formatCurrency } from '../utils/currency';
import { useAuth } from '../context/AuthContext';
import './FriendsPage.css';

const FriendsPage = () => {
    const { user } = useAuth();
    const [friends, setFriends] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedFriend, setSelectedFriend] = useState(null);
    const [activeTab, setActiveTab] = useState('pay');
    const [transferAmount, setTransferAmount] = useState('');
    const [transferLoading, setTransferLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [addFriendEmail, setAddFriendEmail] = useState('');
    const [addFriendLoading, setAddFriendLoading] = useState(false);
    const [chatMessages, setChatMessages] = useState([]);
    const [newChatMessage, setNewChatMessage] = useState('');
    const [messageRequests, setMessageRequests] = useState([]);
    const [showRequests, setShowRequests] = useState(false);

    const [showPinInput, setShowPinInput] = useState(false);
    const [transactionPin, setTransactionPin] = useState('');

    useEffect(() => {
        fetchFriends();
        fetchMessageRequests();
    }, []);

    const fetchFriends = async () => {
        try {
            const response = await getFriends();
            setFriends(response.data || []);
        } catch (error) {
            console.error('Error fetching friends:', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchMessageRequests = async () => {
        try {
            const response = await getPendingMessageRequests();
            setMessageRequests(response.data || []);
        } catch (error) {
            console.error('Error fetching message requests:', error);
        }
    };

    const handleAddFriend = async () => {
        if (!addFriendEmail) {
            setMessage('Please enter friend\'s email');
            return;
        }

        setAddFriendLoading(true);
        try {
            await addFriend(addFriendEmail);
            setMessage('User added to your list!');
            setAddFriendEmail('');
            fetchFriends();
        } catch (error) {
            setMessage(error.response?.data?.message || 'Failed to add user');
        } finally {
            setAddFriendLoading(false);
        }
    };

    const handleRemoveFriend = async (friendId) => {
        try {
            await removeFriend(friendId);
            setMessage('Friend removed successfully!');
            fetchFriends();
        } catch (error) {
            setMessage(error.response?.data?.message || 'Failed to remove friend');
        }
    };

    const handleTransfer = async () => {
        if (!transferAmount || transferAmount <= 0) {
            setMessage('Please enter a valid amount');
            return;
        }
        setShowPinInput(true);
    };
    
    const confirmTransfer = async () => {
        if (!transactionPin || transactionPin.length !== 4) {
            setMessage('Please enter 4-digit PIN');
            return;
        }
        
        setTransferLoading(true);
        try {
            console.log('Transfer params:', {
                email: selectedFriend.email,
                amount: parseFloat(transferAmount),
                category: 'TRANSFER',
                description: `Transfer to ${selectedFriend.username}`,
                pin: transactionPin
            });
            
            const response = await transferToFriend(
                selectedFriend.email, 
                parseFloat(transferAmount), 
                'TRANSFER', 
                `Transfer to ${selectedFriend.username}`, 
                transactionPin
            );
            
            setMessage(`Successfully sent ₹${transferAmount} to ${selectedFriend.username}`);
            setTransferAmount('');
            setTransactionPin('');
            setShowPinInput(false);
        } catch (error) {
            console.error('Transfer error:', error);
            setMessage(error.response?.data?.message || error.message || 'Transfer failed');
        } finally {
            setTransferLoading(false);
        }
    };

    const openFriendModal = async (friend) => {
        setSelectedFriend(friend);
        try {
            const response = await getChatMessages(friend.email);
            setChatMessages(response.data);
        } catch (error) {
            console.error('Error loading chat:', error);
        }
    };

    const handleSendMessage = async () => {
        if (!newChatMessage.trim()) return;

        try {
            const response = await sendMessage(selectedFriend.email, newChatMessage);
            if (response.data.id === -1) {
                setMessage('Message request sent! Wait for them to accept.');
            } else {
                const chatResponse = await getChatMessages(selectedFriend.email);
                setChatMessages(chatResponse.data);
            }
            setNewChatMessage('');
        } catch (error) {
            console.error('Error sending message:', error);
            setMessage('Failed to send message');
        }
    };

    const handleRespondToRequest = async (requestId, accept) => {
        try {
            await respondToMessageRequest(requestId, accept);
            setMessage(accept ? 'Request accepted! You are now friends.' : 'Request declined.');
            fetchMessageRequests();
            fetchFriends();
        } catch (error) {
            setMessage(error.response?.data?.message || 'Failed to respond to request');
        }
    };

    const handleQuickTransfer = async (amount) => {
        setTransferAmount(amount.toString());
        setShowPinInput(true);
    };

    if (loading) {
        return (
            <div className="friends-page">
                <div className="loading-container">
                    <div className="loading-spinner"></div>
                    <p>Loading friends...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="friends-page" style={{height: '100vh', display: 'flex', flexDirection: 'column', overflow: 'hidden'}}>
            <div className="friends-header">
                <h1>💰 Pay Friends</h1>
                <p>Send money and chat with your friends</p>
                {messageRequests.length > 0 && (
                    <button 
                        className="requests-btn"
                        onClick={() => setShowRequests(!showRequests)}
                    >
                        📩 {messageRequests.length} Request{messageRequests.length > 1 ? 's' : ''}
                    </button>
                )}
            </div>

            {message && (
                <div className={`message ${message.includes('Successfully') ? 'success' : 'error'}`}>
                    {message}
                    <button onClick={() => setMessage('')}>×</button>
                </div>
            )}

            {showRequests && messageRequests.length > 0 && (
                <div className="message-requests-section">
                    <h3>Message Requests</h3>
                    {messageRequests.map((request) => (
                        <div key={request.id} className="request-item">
                            <div className="request-info">
                                <strong>{request.sender.username}</strong>
                                <p>{request.message}</p>
                                <small>{new Date(request.createdAt).toLocaleDateString()}</small>
                            </div>
                            <div className="request-actions">
                                <button 
                                    className="accept-btn"
                                    onClick={() => handleRespondToRequest(request.id, true)}
                                >
                                    Accept
                                </button>
                                <button 
                                    className="decline-btn"
                                    onClick={() => handleRespondToRequest(request.id, false)}
                                >
                                    Decline
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <div className="search-section">
                <div className="search-bar">
                    <input
                        type="email"
                        value={addFriendEmail}
                        onChange={(e) => setAddFriendEmail(e.target.value)}
                        placeholder="Send message request to email"
                        className="search-input"
                    />
                    <button 
                        className="add-friend-btn"
                        onClick={handleAddFriend}
                        disabled={addFriendLoading || !addFriendEmail}
                    >
                        {addFriendLoading ? '...' : 'Send'}
                    </button>
                </div>
            </div>

            <div className="friends-list" style={{flex: 1, overflowY: 'auto', maxHeight: 'calc(100vh - 200px)'}}>
                {friends.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-icon">👥</div>
                        <h3>No friends yet</h3>
                        <p>Add friends to start sending money</p>
                    </div>
                ) : (
                    friends.map((friend) => (
                        <div key={friend.userId} className="friend-item" onClick={() => openFriendModal(friend)}>
                            <div className="friend-avatar">
                                {friend.username.charAt(0).toUpperCase()}
                            </div>
                            <div className="friend-details">
                                <h4>{friend.username}</h4>
                                <p>{friend.email}</p>
                            </div>
                            <button 
                                className="friend-delete-btn"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    if (window.confirm(`Remove ${friend.username} from friends?`)) {
                                        handleRemoveFriend(friend.userId);
                                    }
                                }}
                            >
                                🗑️
                            </button>
                            <div className="friend-arrow">›</div>
                        </div>
                    ))
                )}
            </div>

            {selectedFriend && (
                <div className="friend-modal-overlay" onClick={() => setSelectedFriend(null)}>
                    <div className="friend-modal" onClick={(e) => e.stopPropagation()} style={{height: '90vh', maxHeight: '600px', display: 'flex', flexDirection: 'column'}}>
                        <div className="friend-modal-header">
                            <button className="back-btn" onClick={() => setSelectedFriend(null)}>‹</button>
                            <div className="friend-info">
                                <div className="friend-avatar-large">
                                    {selectedFriend.username.charAt(0).toUpperCase()}
                                </div>
                                <h3>{selectedFriend.username}</h3>
                                <p>{selectedFriend.email}</p>
                            </div>
                            <div className="header-spacer"></div>
                        </div>
                        
                        <div className="tab-navigation">
                            <div className="single-tab active">
                                💬 Chat & Pay
                            </div>
                        </div>



                        {selectedFriend && (
                            <div className="chat-section" style={{flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0}}>
                                <div className="chat-messages-container" style={{flex: 1, overflowY: 'auto', maxHeight: '300px', padding: '10px', border: '1px solid #ddd', borderRadius: '8px', marginBottom: '10px'}}>
                                    {chatMessages.map((msg) => (
                                        <div key={msg.id} className={`message ${msg.sender.email === user.email ? 'sent' : 'received'}`}>
                                            <div className="message-bubble">{msg.content}</div>
                                            <div className="message-time">{new Date(msg.timestamp).toLocaleTimeString()}</div>
                                        </div>
                                    ))}
                                </div>
                                <div className="chat-input-section" style={{flexShrink: 0, padding: '10px', borderTop: '1px solid #eee'}}>
                                    <div className="quick-money-buttons" style={{display: 'flex', gap: '8px', marginBottom: '10px', justifyContent: 'center'}}>
                                        {[100, 500, 1000].map(amount => (
                                            <button 
                                                key={amount}
                                                className="quick-money-btn"
                                                onClick={() => handleQuickTransfer(amount)}
                                            >
                                                ₹{amount}
                                            </button>
                                        ))}
                                    </div>
                                    <div style={{display: 'flex', gap: '8px', alignItems: 'center'}}>
                                        <input
                                            type="number"
                                            value={transferAmount}
                                            onChange={(e) => setTransferAmount(e.target.value)}
                                            placeholder="₹ Amount"
                                            style={{width: '80px', padding: '8px', border: '1px solid #ddd', borderRadius: '6px', fontSize: '14px'}}
                                        />
                                        <button 
                                            type="button"
                                            onClick={handleTransfer}
                                            disabled={!transferAmount || transferAmount <= 0}
                                            style={{padding: '8px 12px', background: '#28a745', color: 'white', border: 'none', borderRadius: '6px', fontSize: '12px', opacity: (!transferAmount || transferAmount <= 0) ? 0.5 : 1}}
                                        >
                                            Pay
                                        </button>
                                        <input
                                            type="text"
                                            value={newChatMessage}
                                            onChange={(e) => setNewChatMessage(e.target.value)}
                                            placeholder="Type a message..."
                                            style={{flex: 1, padding: '8px', border: '1px solid #ddd', borderRadius: '6px'}}
                                        />
                                        <button 
                                            type="button"
                                            onClick={handleSendMessage}
                                            style={{padding: '8px 12px', background: '#007bff', color: 'white', border: 'none', borderRadius: '6px'}}
                                        >
                                            Send
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
            
            {showPinInput && (
                <div className="pin-modal-overlay" style={{position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000}}>
                    <div className="pin-modal" style={{background: 'white', padding: '20px', borderRadius: '12px', minWidth: '300px', textAlign: 'center'}}>
                        <h3>Enter Transaction PIN</h3>
                        <input
                            type="password"
                            maxLength="4"
                            value={transactionPin}
                            onChange={(e) => setTransactionPin(e.target.value)}
                            placeholder="4-digit PIN"
                            className="pin-input"
                        />
                        <div className="pin-actions" style={{display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '15px'}}>
                            <button onClick={() => setShowPinInput(false)} style={{padding: '8px 16px', border: '1px solid #ddd', borderRadius: '6px', background: 'white'}}>Cancel</button>
                            <button onClick={confirmTransfer} disabled={transactionPin.length !== 4} style={{padding: '8px 16px', border: 'none', borderRadius: '6px', background: '#007bff', color: 'white', opacity: transactionPin.length !== 4 ? 0.5 : 1}}>
                                Confirm Transfer
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default FriendsPage;