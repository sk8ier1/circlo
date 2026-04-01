import React from 'react';
import Image from 'next/image';
import './globals.css';
import Logo from './img/logo.png';
import Link from 'next/link';

export default function Home() {
    return (
        <div className="container">
            {/* Header */}
            <header className="header">
                <nav className="navbar">
                    <h1 className="logo"><Image src={Logo} alt="Circlo" width={1200} height={200} /> </h1>                    
                </nav>
            </header>

            {/* Hero Section */}
            <main className="hero">
                <h2 className="hero-title">Welcome to Circlo</h2>
                <br />
                <hr />
                <br />
                <p className="hero-subtitle">Something good is coming soon!</p>
            <br />
            <hr />
            <br />
            <Link href="/login" className="btn btn-primary">
                Login
            </Link>
            </main>

            {/* Footer */}
            <footer className="footer">
                <p>&copy; 2026 Circlo. All rights reserved.</p>
            </footer>
        </div>
    );
}