import axios from "axios";

const API_URL = "https://8080-fcaedddddbaaadbfadeeefdfbafafbbaa.premiumproject.examly.io";

const api = axios.create({ 
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json'
    },
    timeout: 10000 // 10 second timeout
});

// Add request interceptor for logging and token
api.interceptors.request.use(
    (config) => {
        console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`);
        console.log('Request data:', config.data);
        
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        console.error('❌ Request Error:', error);
        return Promise.reject(error);
    }
);

// Add response interceptor for error handling
api.interceptors.response.use(
    (response) => {
        console.log(`✅ API Response: ${response.status} ${response.config.url}`);
        console.log('Response data:', response.data);
        return response;
    },
    (error) => {
        console.error('❌ API Error:', error);
        
        if (error.code === 'ECONNABORTED') {
            console.error('Request timeout - Backend may be down');
        } else if (error.response) {
            console.error('Response status:', error.response.status);
            console.error('Response data:', error.response.data);
            console.error('Response headers:', error.response.headers);
        } else if (error.request) {
            console.error('No response received:', error.request);
            console.error('Network error or CORS issue');
        } else {
            console.error('Error setting up request:', error.message);
        }
        
        return Promise.reject(error);
    }
);

// Auth APIs with enhanced error handling
export const login = async (email, password) => {
    try {
        console.log('🔐 Attempting login for:', email);
        const response = await api.post('/api/auth/login', { email, password });
        console.log('✅ Login successful');
        return response;
    } catch (error) {
        console.error('❌ Login failed:', error.response?.data || error.message);
        throw error;
    }
};

export const register = async (registrationData) => {
    try {
        console.log('📝 Attempting registration for:', registrationData);
        const response = await api.post('/api/auth/register', registrationData);
        console.log('✅ Registration successful');
        return response;
    } catch (error) {
        console.error('❌ Registration failed:', error.response?.data || error.message);
        throw error;
    }
};

// User APIs
export const getUsers = (params) => 
    api.get('/api/admin/users', { params });

export const deleteUser = (userId) => 
    api.delete(`/api/admin/users/${userId}`);

export const changeUserRole = (userId, role) => 
    api.put(`/api/admin/users/${userId}/role`, { role });

// Wallet APIs
export const getWallet = () => 
    api.get('/api/wallet');

export const topUpWallet = (amount, pin) => 
    api.post('/api/wallet/top-up', { amount, pin });

export const transferFunds = (recipientAccountNumber, amount, expenseCategory, description, pin) => 
    api.post('/api/wallet/transfer', { recipientAccountNumber, amount, expenseCategory, description, pin });

// Transaction APIs
export const getUserTransactions = (params) => 
    api.get('/api/transactions', { params });

export const getAllTransactions = (params) => 
    api.get('/api/transactions/admin', { params });

// Expense APIs
export const addExpense = (expenseData) => 
    api.post('/api/transactions/expense', expenseData);

export const getExpenseStats = () => 
    api.get('/api/transactions/expense-stats');

// Password Reset APIs
export const forgotPassword = (email) => 
    api.post('/api/auth/forgot-password', { email });

export const resetPassword = (token, newPassword) => 
    api.post('/api/auth/reset-password', { token, newPassword });

// News APIs
export const getNews = (page = 0, size = 10) => 
    api.get(`/api/news?page=${page}&size=${size}`);

export const refreshNews = () => 
    api.post('/api/news/refresh');

// Admin APIs
export const getDashboardStats = () => 
    api.get('/api/admin/dashboard');

export const getAnalytics = () => 
    api.get('/api/admin/analytics');

export const getAuthDebug = () => 
    api.get('/api/admin/auth-debug');

// Profile APIs
export const getUserProfile = () => 
    api.get('/api/profile');

export const updateUserProfile = (profileData) => 
    api.put('/api/profile', profileData);

// Friends APIs
export const getFriends = () => 
    api.get('/api/friends');

export const addFriend = (email) => 
    api.post('/api/friends/add', { email });

export const removeFriend = (friendId) => 
    api.delete(`/api/friends/${friendId}`);

export const transferToFriend = (friendEmail, amount, expenseCategory, description, pin) => 
    api.post('/api/wallet/transfer-to-friend', { friendEmail, amount, expenseCategory, description, pin });

export const setTransactionPin = (pin) => 
    api.post('/api/wallet/set-pin', { pin });

// Message APIs
export const sendMessage = (receiverEmail, content) => 
    api.post('/api/messages/send', { receiverEmail, content });

export const getChatMessages = (friendEmail) => 
    api.get(`/api/messages/chat/${friendEmail}`);

export const sendMessageRequest = (receiverEmail, message) => 
    api.post('/api/messages/request', { receiverEmail, message });

export const getPendingMessageRequests = () => 
    api.get('/api/messages/requests');

export const respondToMessageRequest = (requestId, accept) => 
    api.post('/api/messages/requests/respond', { requestId, accept });

export const canSendDirectMessage = (receiverEmail) => 
    api.get(`/api/messages/can-send/${receiverEmail}`);

// Notification APIs
export const getNotifications = (params) => 
    api.get('/api/notifications', { params });

export const getUnreadCount = () => 
    api.get('/api/notifications/unread-count');

export const markNotificationAsRead = (notificationId) => 
    api.put(`/api/notifications/${notificationId}/read`);

export default api;
