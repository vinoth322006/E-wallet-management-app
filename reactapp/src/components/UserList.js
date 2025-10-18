import React, { useEffect, useState } from "react";
import { getUsers, deleteUser, changeUserRole } from "../utils/api";
import "./UserList.css";

export default function UserList() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    
    // Pagination state
    const [currentPage, setCurrentPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [pageSize, setPageSize] = useState(10);
    
    // Sorting state
    const [sortBy, setSortBy] = useState('username');
    const [sortDir, setSortDir] = useState('asc');
    
    // Filtering state
    const [searchTerm, setSearchTerm] = useState('');
    const [roleFilter, setRoleFilter] = useState('');

    const fetchData = async () => {
        setLoading(true);
        setError("");
        try {
            const params = {
                page: currentPage,
                size: pageSize,
                sortBy,
                sortDir,
                search: searchTerm,
                role: roleFilter
            };
            const res = await getUsers(params);
            setUsers(res.data.content || res.data || []);
            setTotalPages(res.data.totalPages || 1);
        } catch (err) {
            setError("Failed to fetch users");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this user?")) return;
        try {
            await deleteUser(id);
            setSuccess("User deleted successfully!");
            fetchData();
        } catch (err) {
            setError("Failed to delete user");
        }
    };

    const handleRoleChange = async (userId, currentRole) => {
        const newRole = currentRole === 'USER' ? 'ADMIN' : 'USER';
        const action = newRole === 'ADMIN' ? 'promote to admin' : 'demote to user';
        
        if (!window.confirm(`Are you sure you want to ${action}?`)) return;
        
        try {
            await changeUserRole(userId, newRole);
            setSuccess(`User role changed to ${newRole} successfully!`);
            fetchData();
        } catch (err) {
            setError("Failed to change user role");
        }
    };

    useEffect(() => {
        fetchData();
    }, [currentPage, pageSize, sortBy, sortDir, searchTerm, roleFilter]);

    const handleSort = (field) => {
        if (sortBy === field) {
            setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
        } else {
            setSortBy(field);
            setSortDir('asc');
        }
        setCurrentPage(0);
    };

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
        setCurrentPage(0);
    };

    const handleRoleFilter = (e) => {
        setRoleFilter(e.target.value);
        setCurrentPage(0);
    };

    return (
        <div className="userlist-container">
            <h2 className="userlist-title">User Management</h2>

            {error && <p className="userlist-message userlist-error">{error}</p>}
            {success && <p className="userlist-message userlist-success">{success}</p>}

            {/* Filters and Controls */}
            <div className="userlist-controls">
                <div className="search-filter">
                    <input
                        type="text"
                        placeholder="Search users..."
                        value={searchTerm}
                        onChange={handleSearch}
                        className="search-input"
                    />
                    <select value={roleFilter} onChange={handleRoleFilter} className="role-filter">
                        <option value="">All Roles</option>
                        <option value="USER">Users</option>
                        <option value="ADMIN">Admins</option>
                    </select>
                </div>
                <div className="page-size-control">
                    <label>Show: </label>
                    <select value={pageSize} onChange={(e) => {setPageSize(Number(e.target.value)); setCurrentPage(0);}}>
                        <option value={5}>5</option>
                        <option value={10}>10</option>
                        <option value={20}>20</option>
                        <option value={50}>50</option>
                    </select>
                    <span> per page</span>
                </div>
            </div>

            {loading ? (
                <p>Loading users...</p>
            ) : users.length === 0 ? (
                <p>No users found.</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="userlist-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th onClick={() => handleSort('username')} className="sortable">
                                    Username {sortBy === 'username' && (sortDir === 'asc' ? '↑' : '↓')}
                                </th>
                                <th onClick={() => handleSort('email')} className="sortable">
                                    Email {sortBy === 'email' && (sortDir === 'asc' ? '↑' : '↓')}
                                </th>
                                <th onClick={() => handleSort('role')} className="sortable">
                                    Role {sortBy === 'role' && (sortDir === 'asc' ? '↑' : '↓')}
                                </th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user, idx) => (
                                <tr key={user.userId}>
                                    <td>{currentPage * pageSize + idx + 1}</td>
                                    <td>{user.username}</td>
                                    <td>{user.email}</td>
                                    <td>
                                        <span className={`role-badge ${user.role.toLowerCase()}`}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td>
                                        <button
                                            onClick={() => handleRoleChange(user.userId, user.role)}
                                            className={`role-btn ${user.role === 'USER' ? 'promote' : 'demote'}`}
                                        >
                                            {user.role === 'USER' ? 'Make Admin' : 'Make User'}
                                        </button>
                                        <button
                                            onClick={() => handleDelete(user.userId)}
                                            className="delete-btn"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
            
            {/* Pagination */}
            {totalPages > 1 && (
                <div className="pagination">
                    <button
                        onClick={() => setCurrentPage(0)}
                        disabled={currentPage === 0}
                        className="pagination-btn"
                    >
                        First
                    </button>
                    <button
                        onClick={() => setCurrentPage(currentPage - 1)}
                        disabled={currentPage === 0}
                        className="pagination-btn"
                    >
                        Previous
                    </button>
                    <span className="pagination-info">
                        Page {currentPage + 1} of {totalPages}
                    </span>
                    <button
                        onClick={() => setCurrentPage(currentPage + 1)}
                        disabled={currentPage >= totalPages - 1}
                        className="pagination-btn"
                    >
                        Next
                    </button>
                    <button
                        onClick={() => setCurrentPage(totalPages - 1)}
                        disabled={currentPage >= totalPages - 1}
                        className="pagination-btn"
                    >
                        Last
                    </button>
                </div>
            )}
        </div>
    );
}
