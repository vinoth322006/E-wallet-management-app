import React from "react";
import "./App.css";
import "./components/GlobalStyles.css";
import "./styles/banking.css";
import "./styles/professional-banking.css";
import "./styles/theme.css";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import ThemeProvider from "./components/ThemeProvider";
import Home from "./components/Home";
import Login from "./components/Login";
import Register from "./components/Register";
import UserDashboard from "./components/UserDashboard";
import AdminDashboard from "./components/AdminDashboard";
import TransactionsPage from "./components/TransactionsPage";
import WalletPage from "./components/WalletPage";
import TopUpPage from "./components/TopUpPage";
import TransferPage from "./components/TransferPage";
import UsersPage from "./components/UsersPage";
import AnalyticsPage from "./components/AnalyticsPage";
import FriendsPage from "./components/FriendsPage";
import ChatWindow from "./components/ChatWindow";
import MessageRequests from "./components/MessageRequests";
import ProfilePage from "./components/ProfilePage";
import NotificationsPage from "./components/NotificationsPage";
import ReportsPage from "./components/ReportsPage";
import SettingsPage from "./components/SettingsPage";
import HelpSupportPage from "./components/HelpSupportPage";

import CardManagementPage from "./components/CardManagementPage";
import ExpenseTracker from "./components/ExpenseTracker";
import ForgotPassword from "./components/ForgotPassword";
import NewsPage from "./components/NewsPage";
import ResetPassword from "./components/ResetPassword";
import Sidebar from "./components/Sidebar";
import CalculatorPage from "./components/CalculatorPage";

function AppContent() {
    const { user, loading } = useAuth();
    const [sidebarOpen, setSidebarOpen] = React.useState(false);

    if (loading) {
        return (
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '100vh',
                backgroundColor: 'var(--color-gray-50)',
                gap: 'var(--space-4)'
            }}>
                <div className="loading-spinner"></div>
                <p style={{
                    fontSize: 'var(--text-lg)',
                    fontWeight: 'var(--font-medium)',
                    color: 'var(--color-gray-600)'
                }}>Loading E-Wallet Pro...</p>
            </div>
        );
    }

    return (
        <Router>
            <div style={{
                minHeight: '100vh',
                backgroundColor: 'var(--color-gray-50)',
                fontFamily: 'var(--font-primary)'
            }}>
                {user && (
                    <>
                        <button 
                            className="btn btn-secondary mobile-nav-toggle"
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            style={{
                                display: 'none',
                                position: 'fixed',
                                top: 'var(--space-4)',
                                left: 'var(--space-4)',
                                zIndex: 1000,
                                minWidth: '48px',
                                height: '48px',
                                padding: 'var(--space-2)'
                            }}
                        >
                            ☰
                        </button>
                        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
                    </>
                )}
                <div className={`banking-main ${user ? '' : 'no-sidebar'}`} style={{
                    minHeight: '100vh',
                    backgroundColor: 'var(--color-gray-50)',
                    padding: 'var(--space-6)'
                }}>
                    <Routes>
                        <Route path="/login" element={!user ? <Login /> : <Navigate to="/dashboard" />} />
                        <Route path="/register" element={!user ? <Register /> : <Navigate to="/dashboard" />} />
                        <Route path="/forgot-password" element={!user ? <ForgotPassword /> : <Navigate to="/dashboard" />} />
                        <Route path="/reset-password" element={!user ? <ResetPassword /> : <Navigate to="/dashboard" />} />
                        <Route 
                            path="/dashboard" 
                            element={
                                user ? (
                                    user.role === 'ADMIN' ? <AdminDashboard /> : <UserDashboard />
                                ) : (
                                    <Navigate to="/login" />
                                )
                            } 
                        />
                        <Route 
                            path="/transactions" 
                            element={user ? <TransactionsPage /> : <Navigate to="/login" />} 
                        />
                        <Route 
                            path="/wallet" 
                            element={user && user.role === 'USER' ? <WalletPage /> : <Navigate to="/dashboard" />} 
                        />
                        <Route 
                            path="/wallet/topup" 
                            element={user && user.role === 'USER' ? <TopUpPage /> : <Navigate to="/dashboard" />} 
                        />
                        <Route 
                            path="/wallet/transfer" 
                            element={user && user.role === 'USER' ? <TransferPage /> : <Navigate to="/dashboard" />} 
                        />
                        <Route 
                            path="/users" 
                            element={user && user.role === 'ADMIN' ? <UsersPage /> : <Navigate to="/dashboard" />} 
                        />
                        <Route 
                            path="/analytics" 
                            element={user && user.role === 'ADMIN' ? <AnalyticsPage /> : <Navigate to="/dashboard" />} 
                        />
                        <Route 
                            path="/friends" 
                            element={user && user.role === 'USER' ? <FriendsPage /> : <Navigate to="/dashboard" />} 
                        />
                        <Route 
                            path="/chat/:friendEmail" 
                            element={user && user.role === 'USER' ? <ChatWindow /> : <Navigate to="/dashboard" />} 
                        />
                        <Route 
                            path="/message-requests" 
                            element={user && user.role === 'USER' ? <MessageRequests /> : <Navigate to="/dashboard" />} 
                        />
                        <Route 
                            path="/profile" 
                            element={user ? <ProfilePage /> : <Navigate to="/login" />} 
                        />
                        <Route 
                            path="/notifications" 
                            element={user ? <NotificationsPage /> : <Navigate to="/login" />} 
                        />
                        <Route 
                            path="/reports" 
                            element={user && user.role === 'ADMIN' ? <ReportsPage /> : <Navigate to="/dashboard" />} 
                        />
                        <Route 
                            path="/settings" 
                            element={user ? <SettingsPage /> : <Navigate to="/login" />} 
                        />
                        <Route 
                            path="/help" 
                            element={user ? <HelpSupportPage /> : <Navigate to="/login" />} 
                        />

                        <Route 
                            path="/cards" 
                            element={user && user.role === 'USER' ? <CardManagementPage /> : <Navigate to="/dashboard" />} 
                        />
                        <Route 
                            path="/expenses" 
                            element={user && user.role === 'USER' ? <ExpenseTracker /> : <Navigate to="/dashboard" />} 
                        />
                        <Route 
                            path="/news" 
                            element={user ? <NewsPage /> : <Navigate to="/login" />} 
                        />
                        <Route 
                            path="/calculator" 
                            element={user ? <CalculatorPage /> : <Navigate to="/login" />} 
                        />
                        <Route path="/home" element={!user ? <Home /> : <Navigate to="/dashboard" />} />
                        <Route path="/" element={<Navigate to={user ? "/dashboard" : "/home"} />} />
                    </Routes>
                </div>
            </div>
        </Router>
    );
}

function App() {
    return (
        <ThemeProvider>
            <AuthProvider>
                <AppContent />
            </AuthProvider>
        </ThemeProvider>
    );
}

export default App;
