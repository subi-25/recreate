import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-container">
                {/* Left Side - Image/Carousel Placeholder */}
                <div className="hero-image">
                    <img
                        src="https://images.unsplash.com/photo-1527137342181-19aab11a8ee8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                        alt="Comforting hug"
                        className="hero-img-content"
                    />
                    <div className="hero-dots">
                        <span className="dot active"></span>
                        <span className="dot"></span>
                        <span className="dot"></span>
                    </div>
                </div>

                {/* Right Side - Content */}
                <div className="hero-content">
                    <h1>Holistic <br /><span className="highlight">Care</span></h1>
                    <p className="hero-subtitle">MENTAL HEALTH SERVICES IN RALEIGH, NC</p>
                    <div className="hero-shape"></div>
                </div>
            </div>

            {/* Banner Section */}
            <div className="hero-banner">
                <div className="container">
                    <h2>Empower Your Mind, Transform Your Life</h2>
                    <p>Discover the support and tools you need for lasting mental well-being.</p>
                </div>
            </div>
        </section>
    );
};

export default Hero;
