import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import './Header.css';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    const closeMenu = () => setIsMenuOpen(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close menu when route changes
    useEffect(() => {
        closeMenu();
    }, [location]);

    return (
        <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
            {/* Top Bar */}
            <div className="top-bar">
                <div className="container top-bar-content">
                    <div className="contact-info">
                        <a href="tel:9193220140" className="contact-link">
                            <Phone size={14} />
                            <span>919-322-0140</span>
                        </a>
                    </div>
                    <a href="https://avighnawellnessandgrowthcare.kareo.com/book-appointment" target="_blank" rel="noopener noreferrer" className="book-btn-sm">
                        <Calendar size={14} />
                        <span>Book Online</span>
                    </a>
                </div>
            </div>

            {/* Main Navbar */}
            <div className="main-nav">
                <div className="container nav-container">
                    {/* Logo */}
                    <Link to="/" className="logo">
                        <div className="logo-icon">
                            {/* Placeholder for Tree Logo */}
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="tree-icon">
                                <path d="M12 2L12 22" />
                                <path d="M12 22C12 22 20 18 20 12C20 6 12 2 12 2C12 2 4 6 4 12C4 18 12 22 12 22Z" fill="var(--color-primary)" stroke="none" opacity="0.2" />
                                <path d="M3 12h18" />
                                <path d="M12 10l4 -4" />
                                <path d="M12 10l-4 -4" />
                                <path d="M12 14l4 4" />
                                <path d="M12 14l-4 4" />
                            </svg>
                        </div>
                        <div className="logo-text">
                            <span className="brand-name">Avighna</span>
                            <span className="brand-tagline">Holistic Care</span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="desktop-nav">
                        <ul className="nav-links">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/about">About</Link></li>
                            <li><Link to="/meet-the-team">Meet the Team</Link></li>
                            <li><Link to="/services">Services</Link></li>
                            <li><Link to="/reviews">Reviews</Link></li>
                            <li><Link to="/contact">Contact</Link></li>
                            <li><a href="https://provider.kareo.com/client-portal" target="_blank" rel="noopener noreferrer" className="external-link">Patient Portal</a></li>
                        </ul>
                        <a href="https://avighnawellnessandgrowthcare.kareo.com/book-appointment" className="btn-primary">Book Now</a>
                    </nav>

                    {/* Mobile Menu Toggle */}
                    <button className="mobile-toggle" onClick={toggleMenu} aria-label="Toggle Menu">
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation Drawer */}
            <div className={`mobile-nav ${isMenuOpen ? 'open' : ''}`}>
                <nav>
                    <ul className="mobile-links">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/about">About</Link></li>
                        <li><Link to="/meet-the-team">Meet the Team</Link></li>
                        <li><Link to="/services">Services</Link></li>
                        <li><Link to="/reviews">Reviews</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                        <li><a href="https://provider.kareo.com/client-portal" target="_blank" rel="noopener noreferrer">Patient Portal</a></li>
                        <li>
                            <a href="https://avighnawellnessandgrowthcare.kareo.com/book-appointment" className="btn-primary mobile-btn">
                                Book Online
                            </a>
                        </li>
                    </ul>
                </nav>
            </div>

            {/* Overlay */}
            {isMenuOpen && <div className="overlay" onClick={closeMenu}></div>}
        </header>
    );
};

export default Header;
