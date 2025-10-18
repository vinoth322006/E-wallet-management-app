import React, { useState } from "react";
import { createUser } from "../utils/api";
import "./UserForm.css";

export default function UserForm({ onUserCreated }) {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const validateEmail = (value) => /\S+@\S+\.\S+/.test(value);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!username || !email) {
            setError("Required");
            return;
        }
        if (!validateEmail(email)) {
            setError("Invalid email");
            return;
        }

        try {
            const res = await createUser({ username, email });
            if (onUserCreated) onUserCreated(res);
            setSuccess("User created");
            setUsername("");
            setEmail("");
        } catch {
            setError("Failed to create user");
        }
    };

    return (
        <div className="form-container">
            <h2 className="form-title">Create New User</h2>
            <form onSubmit={handleSubmit} className="user-form">
                {error && (
                    <div className="error-text" data-testid="form-error">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="success-text" data-testid="form-success">
                        {success}
                    </div>
                )}

                <label htmlFor="username" className="form-label">
                    Username
                </label>
                <input
                    id="username"
                    type="text"
                    data-testid="username-input"
                    className="form-input"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)} />

                <label htmlFor="email" className="form-label">
                    Email
                </label>
                <input
                    id="email"
                    type="email"
                    data-testid="email-input"
                    className="form-input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)} />

                <button type="submit" className="submit-btn">
                    Create User
                </button>
            </form>
        </div>
    );
}
