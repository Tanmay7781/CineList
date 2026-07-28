import React, { useState } from "react";
import './Auth.css';

function Register(props) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    async function handleSubmit(event) {
        event.preventDefault();


        if (!email || !password || !confirmPassword) {
            alert("Please enter both email and password.");
            return;
        }

        if (password !== confirmPassword) {
            alert("Passwords don't match, try again");
            return;
        }


        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({
                    email: email,
                    password: password,
                    confirmPassword: confirmPassword
                })
            });



            if (response.ok) {
                const data = await response.json();
                console.log(data);
                props.setShowRegister(false);
            }
            else {
                alert(data.message);
            }

        } catch (err) {
            console.log(err);
        }
    }

    return (
        <div className="auth-container">
            <form onSubmit={handleSubmit} className="auth-form">
                <h1>CineList</h1>
                <h2>Create your account</h2>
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
                <input
                    type="password"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                />

                <button type="submit">Register</button>
                <p onClick={() => props.setShowRegister(false)} style={{ cursor: "pointer" }}>Already have an account? Login</p>
            </form>
        </div>
    );
}

export default Register;