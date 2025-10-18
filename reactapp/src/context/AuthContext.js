import React, { createContext, useContext, useState, useEffect } from 'react';
import { login as apiLogin, register as apiRegister } from '../utils/api';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        console.log('🔄 AuthContext: Initializing authentication state');
        const token = localStorage.getItem('token');
        const userData = localStorage.getItem('user');
        
        if (token && userData) {
            try {
                const parsedUser = JSON.parse(userData);
                setUser(parsedUser);
                console.log('✅ AuthContext: User restored from localStorage:', parsedUser);
            } catch (error) {
                console.error('❌ AuthContext: Error parsing stored user data:', error);
                localStorage.removeItem('token');
                localStorage.removeItem('user');
            }
        } else {
            console.log('🔒 AuthContext: No stored authentication found');
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        try {
            console.log('🔐 AuthContext: Starting login process');
            const response = await apiLogin(email, password);
            
            console.log('📋 AuthContext: Login response received:', response.data);
            const { token, ...userData } = response.data;
            
            if (!token) {
                console.error('❌ AuthContext: No token received in response');
                return { success: false, message: 'Invalid response from server' };
            }
            
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(userData));
            
            setUser(userData);
            console.log('✅ AuthContext: Login successful, user set:', userData);
            return { success: true };
        } catch (error) {
            console.error('❌ AuthContext: Login error:', error);
            let errorMessage = 'Login failed';
            
            if (error.response?.data?.message) {
                errorMessage = error.response.data.message;
            } else if (error.message) {
                errorMessage = error.message;
            }
            
            return { success: false, message: errorMessage };
        }
    };

    const register = async (registrationData) => {
        try {
            console.log('📝 AuthContext: Starting registration process');
            const response = await apiRegister(registrationData);
            
            console.log('📋 AuthContext: Registration response received:', response.data);
            const { token, ...userData } = response.data;
            
            if (!token) {
                console.error('❌ AuthContext: No token received in registration response');
                return { success: false, message: 'Invalid response from server' };
            }
            
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(userData));
            
            setUser(userData);
            console.log('✅ AuthContext: Registration successful, user set:', userData);
            return { success: true };
        } catch (error) {
            console.error('❌ AuthContext: Registration error:', error);
            let errorMessage = 'Registration failed';
            
            if (error.response?.data?.message) {
                errorMessage = error.response.data.message;
            } else if (error.response?.data?.error) {
                errorMessage = error.response.data.error;
            } else if (error.message) {
                errorMessage = error.message;
            }
            
            return { success: false, message: errorMessage };
        }
    };

    const logout = () => {
        console.log('🚪 AuthContext: Logging out user');
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
    };

    const value = {
        user,
        login,
        register,
        logout,
        loading
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};