import React, { useState, useEffect } from 'react';
import { getUsers, deleteUser as deleteUserAPI, changeUserRole, register } from '../utils/api';
import Pagination from './Pagination';

const UsersPage = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    
    const [currentPage, setCurrentPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [userSearch, setUserSearch] = useState('');
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [newUser, setNewUser] = useState({
        username: '',
        email: '',
        password: '',
        role: 'USER'
    });

    useEffect(() => {
        fetchUsers();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currentPage, userSearch]);

    const fetchUsers = async () => {
        try {
            const params = {
                page: currentPage,
                size: 5,
                sortBy: 'userId',
                sortDir: 'asc'
            };
            
            if (userSearch) {
                params.search = userSearch;
            }
            
            const response = await getUsers(params);
            setUsers(response.data.content);
            setTotalPages(response.data.totalPages);
        } catch (error) {
            setError('Failed to fetch users');
        } finally {
            setLoading(false);
        }
    };

    const handleRoleChange = async (userId, currentRole, username) => {
        const newRole = currentRole === 'USER' ? 'ADMIN' : 'USER';
        const action = newRole === 'ADMIN' ? 'promote to admin' : 'demote to user';
        
        if (!window.confirm(`Are you sure you want to ${action} "${username}"?`)) {
            return;
        }
        
        setError('');
        setSuccess('');
        
        try {
            await changeUserRole(userId, newRole);
            setSuccess(`User "${username}" ${newRole === 'ADMIN' ? 'promoted to admin' : 'demoted to user'} successfully`);
            await fetchUsers();
        } catch (error) {
            setError(`Failed to change role for "${username}": ${error.response?.data?.message || error.message}`);
        }
    };

    const deleteUser = async (userId, userRole, username) => {
        const isAdmin = userRole === 'ADMIN';
        const confirmMessage = isAdmin 
            ? `Are you sure you want to delete ADMIN user "${username}"? This action cannot be undone.`
            : `Are you sure you want to delete user "${username}"?`;
            
        if (!window.confirm(confirmMessage)) {
            return;
        }
        
        setError('');
        setSuccess('');
        
        try {
            await deleteUserAPI(userId);
            setSuccess(`${isAdmin ? 'Admin' : 'User'} "${username}" deleted successfully`);
            await fetchUsers();
        } catch (error) {
            setError(`Failed to delete ${isAdmin ? 'admin' : 'user'} "${username}": ${error.response?.data?.message || error.message}`);
        }
    };

    const createUser = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        
        try {
            await register(newUser);
            setSuccess(`User "${newUser.username}" created successfully`);
            setNewUser({ username: '', email: '', password: '', role: 'USER' });
            setShowCreateForm(false);
            await fetchUsers();
        } catch (error) {
            setError(`Failed to create user: ${error.response?.data?.message || error.message}`);
        }
    };

    if (loading) {
        return <div className="loading">Loading...</div>;
    }

    return (
        <div className="page-container">
            <div className="page-header">
                <div className="page-title-section">
                    <h1 className="page-title">User Management</h1>
                    <p className="page-subtitle">Manage system users and accounts</p>
                </div>
            </div>

            <button 
                onClick={() => setShowCreateForm(!showCreateForm)}
                style={{
                    position: 'fixed',
                    bottom: '30px',
                    right: '30px',
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    fontSize: '24px',
                    background: 'var(--primary-500)',
                    color: 'white',
                    border: 'none',
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                    zIndex: 1000
                }}
            >
                +
            </button>

            {error && <div className="alert alert-error">{error}</div>}
            {success && <div className="alert alert-success">{success}</div>}

            {showCreateForm && (
                <div className="card" style={{marginBottom: '24px'}}>
                    <div className="card-header">
                        <h3 className="card-title">Create New User</h3>
                    </div>
                    <div className="card-body">
                        <form onSubmit={createUser}>
                            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px'}}>
                                <div>
                                    <label>Username</label>
                                    <input
                                        type="text"
                                        value={newUser.username}
                                        onChange={(e) => setNewUser({...newUser, username: e.target.value})}
                                        required
                                        style={{width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px'}}
                                    />
                                </div>
                                <div>
                                    <label>Email</label>
                                    <input
                                        type="email"
                                        value={newUser.email}
                                        onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                                        required
                                        style={{width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px'}}
                                    />
                                </div>
                            </div>
                            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px'}}>
                                <div>
                                    <label>Password</label>
                                    <input
                                        type="password"
                                        value={newUser.password}
                                        onChange={(e) => setNewUser({...newUser, password: e.target.value})}
                                        required
                                        style={{width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px'}}
                                    />
                                </div>
                                <div>
                                    <label>Role</label>
                                    <select
                                        value={newUser.role}
                                        onChange={(e) => setNewUser({...newUser, role: e.target.value})}
                                        style={{width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px'}}
                                    >
                                        <option value="USER">User</option>
                                        <option value="ADMIN">Admin</option>
                                    </select>
                                </div>
                            </div>
                            <div style={{display: 'flex', gap: '12px'}}>
                                <button type="submit" className="btn btn-primary">Create User</button>
                                <button type="button" onClick={() => setShowCreateForm(false)} className="btn btn-secondary">Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div className="card">
                <div className="card-header">
                    <h3 className="card-title">
                        <span style={{ marginRight: '10px' }}>👥</span>
                        All Users
                    </h3>
                </div>
                <div className="card-body">
                    <div className="filters">
                        <div className="filter-group">
                            <label>Search Users</label>
                            <input
                                type="text"
                                placeholder="Search by username..."
                                value={userSearch}
                                onChange={(e) => {
                                    setUserSearch(e.target.value);
                                    setCurrentPage(0);
                                }}
                            />
                        </div>
                    </div>

                    <div className="table-responsive">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Username</th>
                                    <th>Email</th>
                                    <th>Account Number</th>
                                    <th>Role</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((user) => (
                                    <tr key={user.userId}>
                                        <td>{user.userId}</td>
                                        <td>{user.username}</td>
                                        <td>{user.email}</td>
                                        <td style={{fontFamily: 'monospace', fontWeight: 'bold'}}>{user.accountNumber || 'N/A'}</td>
                                        <td>
                                            <span className={`status-badge ${
                                                user.role === 'ADMIN' ? 'status-warning' : 'status-success'
                                            }`}>
                                                <span>{user.role === 'ADMIN' ? '🔑' : '👤'}</span>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td>
                                            <button
                                                onClick={() => handleRoleChange(user.userId, user.role, user.username)}
                                                className={`btn ${user.role === 'USER' ? 'btn-success' : 'btn-warning'}`}
                                                style={{ padding: '4px 8px', fontSize: '0.8rem', marginRight: '5px' }}
                                            >
                                                {user.role === 'USER' ? 'Make Admin' : 'Make User'}
                                            </button>
                                            <button
                                                onClick={() => deleteUser(user.userId, user.role, user.username)}
                                                className="btn btn-danger"
                                                style={{ padding: '4px 8px', fontSize: '0.8rem' }}
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div style={{
                        padding: '4px 8px',
                        borderTop: '1px solid var(--gray-200)'
                    }}>
                        <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            onPageChange={setCurrentPage}
                            showFirstLast={true}
                            showPageNumbers={true}
                            maxPageNumbers={5}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UsersPage;