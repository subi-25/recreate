import React from 'react';
import './About.css';

const About = () => {
    return (
        <div className="page-content">
            <section className="section page-header">
                <div className="container text-center">
                    <h1>About Avighna Holistic Care</h1>
                    <p className="page-subtitle">OUR MISSION AND VALUES</p>
                </div>
            </section>

            <section className="section about-main">
                <div className="container about-row">
                    <div className="about-text">
                        <h2>Our Story</h2>
                        <p>
                            Avighna Holistic Care was founded with a vision to provide comprehensive, compassionate,
                            and patient-centered mental health care. We understand that mental well-being is deeply
                            connected to physical health and lifestyle.
                        </p>
                        <p>
                            Our name "Avighna" signifies the removal of obstacles. Our goal is to help you remove
                            the obstacles in your path to mental wellness, empowering you to live your best life.
                        </p>

                        <div className="mission-box">
                            <h3>Our Mission</h3>
                            <p>To empower individuals to achieve mental wellness through a holistic, integrated approach that combines medical expertise with compassionate care.</p>
                        </div>
                    </div>
                    <div className="about-img-large">
                        <img src="https://images.unsplash.com/photo-1516302752625-fcc3c50ae61f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Team meeting" />
                    </div>
                </div>
            </section>

            <section className="section values-section">
                <div className="container">
                    <div className="text-center mb-lg">
                        <h2>Our Core Values</h2>
                    </div>
                    <div className="values-grid">
                        <div className="value-card">
                            <h3>Compassion</h3>
                            <p>We treat every patient with empathy, respect, and kindness.</p>
                        </div>
                        <div className="value-card">
                            <h3>Integrity</h3>
                            <p>We adhere to the highest ethical standards in all our practices.</p>
                        </div>
                        <div className="value-card">
                            <h3>Excellence</h3>
                            <p>We promote continuous learning and provide evidence-based care.</p>
                        </div>
                        <div className="value-card">
                            <h3>Holistic Approach</h3>
                            <p>We address the physical, emotional, and social aspects of health.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
