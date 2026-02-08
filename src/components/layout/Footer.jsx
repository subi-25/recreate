import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Instagram, Linkedin, Clock } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-content">
                {/* Column 1: Brand & About */}
                <div className="footer-col brand-col">
                    <div className="footer-logo">
                        <span className="brand-name-lg">Avighna</span>
                        <span className="brand-tagline-sm">Holistic Care</span>
                    </div>
                    <p className="footer-text">
                        Empowering Your Mind, Transforming Your Life. We provide comprehensive mental health services tailored to your unique needs.
                    </p>
                    <div className="social-links">
                        <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
                        <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
                        <a href="#" aria-label="LinkedIn"><Linkedin size={20} /></a>
                    </div>
                </div>

                {/* Column 2: Quick Links */}
                <div className="footer-col links-col">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/services">Our Services</Link></li>
                        <li><Link to="/meet-the-team">Meet The Team</Link></li>
                        <li><Link to="/reviews">Patient Reviews</Link></li>
                        <li><a href="https://provider.kareo.com/client-portal" target="_blank" rel="noopener noreferrer">Patient Portal</a></li>
                    </ul>
                </div>

                {/* Column 3: Contact & Hours */}
                <div className="footer-col contact-col">
                    <h3>Contact Us</h3>
                    <ul className="contact-list">
                        <li>
                            <MapPin size={18} className="icon" />
                            <span>
                                8311 Brier Creek Pkwy,<br />
                                Suite 105-320,<br />
                                Raleigh, NC 27617
                            </span>
                        </li>
                        <li>
                            <Phone size={18} className="icon" />
                            <a href="tel:9193220140">919-322-0140</a>
                        </li>
                        <li>
                            <Mail size={18} className="icon" />
                            <a href="mailto:info@avighnahc.com">info@avighnahc.com</a>
                        </li>
                        <li>
                            <Clock size={18} className="icon" />
                            <span>Mon-Fri: 9:00 AM - 5:00 PM</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="container bottom-content">
                    <p>&copy; {new Date().getFullYear()} Avighna Holistic Care. All rights reserved.</p>
                    <div className="legal-links">
                        <Link to="/privacy">Privacy Policy</Link>
                        <Link to="/terms">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
