import React, { useState } from "react";
import Register from "./Register";
import './Auth.css';

function Login(props) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    async function handleSubmit(event) {
        event.preventDefault();

        if (!email || !password) {
            alert("Please enter both email and password.");
            return;
        }

        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({
                    email: email,
                    password: password
                })
            });

            const data = await response.json();


            if (response.ok) {
                props.setLoggedIn(true);
            } else {
                alert(data.message);
            }

            console.log(data);
        }

        catch (err) {
            console.log(err);
        }
    }

    return (
        <div className="auth-container">
            <form className="auth-form" onSubmit={handleSubmit}>
                <h1>CineList</h1>
                <h2>Welcome Back</h2>

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                />

                <button type="submit">Login</button>
                <p onClick={() => props.setShowRegister(true)} style={{ cursor: "pointer" }}>Don't have an account? Register</p>

            </form>
        </div>
    );

}

export default Login;