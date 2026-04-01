"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import '../globals.css';
import Logo from '../img/logo.png';
import Link from 'next/link';
import '../register.css';
import toast from "react-hot-toast";

export default function Register() {
    const [formData, setFormData] = useState({
        email: '',
        username: '',
        password: '',
        confirmPassword: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        // Add registration logic here
    };

    return (
        <div className="register-wrapper">
            <div className="register-container">
                <div className="register-header">
                    <Image src={Logo} alt="Circlo Logo" width={50} height={50} />
                    <h1>Create Account</h1>
                </div>

                <form className="register-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="email">Email:</label>
                        <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label htmlFor="username">Username:</label>
                        <input type="text" id="username" name="username" value={formData.username} onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password:</label>
                        <input type="password" id="password" name="password" value={formData.password} onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label htmlFor="confirmPassword">Confirm Password:</label>
                        <input type="password" id="confirmPassword" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} required />
                    </div>

                    <button type="submit" className="register-btn">Register</button>

                    <p className="login-link">
                        Already have an account? <Link href="/login">Login here</Link>
                    </p>
                </form>
            </div>
        </div>
    );
}