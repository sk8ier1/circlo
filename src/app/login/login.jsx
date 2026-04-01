"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import '../globals.css';
import Logo from '../img/logo.png';
import Spinners from '../img/spinner.gif';
import Link from 'next/link';
import '../login.css';
import toast from "react-hot-toast";

export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
    
        //checking if username is valid
        if (!username.trim()) {
            toast.error('Please enter a valid username.');
        }
        //checking if password is at least 6 characters
        if (password.length < 6) {
            toast.error('Please enter a valid password.');
        }
         //checking if password is at least 6 characters
        if (password.length < 6) {  
            toast.error('Password must be at least 6 characters long.');
        }
        // Simulate login process
    };

    const Spinner = () => (
 loading ?     <Image src={Spinners} alt="Loading..." width={24} height={24} />: null
);


    return (
        <div className="login-wrapper">
            <div className="login-container">
                {/* Logo Section */}
                <div className="login-header">
                    <Image 
                        src={Logo} 
                        alt="Circlo Logo" 
                        width={60} 
                        height={60}
                        className="login-logo"
                    />
                </div>

                {/* Form Section */}
                <div className="login-content">
                    <h2>Welcome Back</h2>
                    <p className="login-subtitle">Sign in to your account</p>
                    
                    <form className="login-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="username">Username</label>
                            <input 
                                type="text" 
                                id="username" 
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required 
                                placeholder="Username"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="password">Password</label>
                            <input 
                                type="password" 
                                id="password" 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required 
                                placeholder="••••••••"
                            />
                        </div>
                                 <button
            type="submit"
            className="login-btn"
            disabled={loading}
          >
            {loading ? (
              Spinner()
            ) : (
              "Login"
            )}
          </button>
 
                    </form>

                    <div className="login-footer">
                        <p>Don't have an account? 
                            <Link href="/register">Register here</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}