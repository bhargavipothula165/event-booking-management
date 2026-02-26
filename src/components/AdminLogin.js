import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleAdminLogin = (e) => {
        e.preventDefault();
        // Strict authentication for production feel
        if (username === "admin" && password === "admin123") {
            navigate("/admin-dashboard");
        } else {
            alert("Invalid Credentials. Please use 'admin' and 'admin123'.");
        }
    };

    return (
        <div className="login-container">
            <div className="login-box admin-box">
                <h2>Admin Login</h2>
                <form onSubmit={handleAdminLogin}>
                    <input
                        type="text"
                        placeholder="Admin Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button type="submit" className="admin-btn">Login as Admin</button>
                </form>
            </div>
        </div>
    );
}