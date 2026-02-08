import React from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    return (
        <div className="page-content">
            <section className="section page-header">
                <div className="container text-center">
                    <h1>Contact Us</h1>
                    <p className="page-subtitle">WE'RE HERE TO HELP</p>
                </div>
            </section>

            <section className="section contact-section">
                <div className="container contact-container">
                    {/* Contact Info */}
                    <div className="contact-info-card">
                        <h2>Get In Touch</h2>
                        <p>Ready to start your journey? Contact us to schedule an appointment or ask any questions.</p>

                        <ul className="contact-details">
                            <li>
                                <MapPin className="contact-icon" />
                                <div>
                                    <h4>Visit Us</h4>
                                    <p>8311 Brier Creek Pkwy,<br />Suite 105-320,<br />Raleigh, NC 27617</p>
                                </div>
                            </li>
                            <li>
                                <Phone className="contact-icon" />
                                <div>
                                    <h4>Call Us</h4>
                                    <p><a href="tel:9193220140">919-322-0140</a></p>
                                </div>
                            </li>
                            <li>
                                <Mail className="contact-icon" />
                                <div>
                                    <h4>Email Us</h4>
                                    <p><a href="mailto:info@avighnahc.com">info@avighnahc.com</a></p>
                                </div>
                            </li>
                            <li>
                                <Clock className="contact-icon" />
                                <div>
                                    <h4>Hours</h4>
                                    <p>Mon-Fri: 9:00 AM - 5:00 PM<br />Sat-Sun: Closed</p>
                                </div>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Form */}
                    <div className="contact-form-card">
                        <h2>Send a Message</h2>
                        <form onSubmit={(e) => e.preventDefault()}>
                            <div className="form-group">
                                <label htmlFor="name">Full Name</label>
                                <input type="text" id="name" placeholder="John Doe" required />
                            </div>
                            <div className="form-group">
                                <label htmlFor="email">Email Address</label>
                                <input type="email" id="email" placeholder="john@example.com" required />
                            </div>
                            <div className="form-group">
                                <label htmlFor="phone">Phone Number</label>
                                <input type="tel" id="phone" placeholder="(123) 456-7890" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="message">Message</label>
                                <textarea id="message" rows="5" placeholder="How can we help you?" required></textarea>
                            </div>
                            <button type="submit" className="btn-primary form-btn">
                                Send Message <Send size={16} />
                            </button>
                        </form>
                    </div>
                </div>
            </section>

            {/* Map Placeholder */}
            <section className="map-section">
                <div className="map-placeholder">
                    <iframe
                        title="Google Map"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3232.446366057766!2d-78.7849964847343!3d35.91136598014164!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89acee0c8b6e6f6d%3A0x6b0b0b0b0b0b0b0b!2s8311%20Brier%20Creek%20Pkwy%2C%20Raleigh%2C%20NC%2027617!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
                        width="100%"
                        height="450"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy">
                    </iframe>
                </div>
            </section>
        </div>
    );
};

export default Contact;
