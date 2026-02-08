import React from 'react';
import { Link } from 'react-router-dom';
import './AboutSection.css';

const AboutSection = () => {
    return (
        <section className="section about-section">
            <div className="container about-container">
                <div className="about-image">
                    <img
                        src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                        alt="Compassionate care provider"
                    />
                    <div className="experience-badge">
                        <span className="years">10+</span>
                        <span className="text">Years of<br />Experience</span>
                    </div>
                </div>

                <div className="about-content">
                    <p className="subtitle">WELCOME TO AVIGHNA</p>
                    <h2>Compassionate Care for Your Mental Well-being</h2>
                    <p>
                        At Avighna Holistic Care, we believe in treating the whole person, not just the symptoms.
                        Our integrated approach combines improved traditional psychiatric care with holistic strategies
                        to help you achieve balanced mental health.
                    </p>
                    <p>
                        Whether you are struggling with anxiety, depression, ADHD, or life transitions,
                        our team of dedicated professionals is here to support your journey to wellness.
                    </p>
                    <div className="about-actions">
                        <Link to="/about" className="btn-outline">Learn More About Us</Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
