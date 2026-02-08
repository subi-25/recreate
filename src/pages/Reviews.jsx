import React from 'react';
import Testimonials from '../components/home/Testimonials';

const Reviews = () => {
    return (
        <div className="page-content">
            <section className="section page-header">
                <div className="container text-center">
                    <h1>Patient Reviews</h1>
                    <p className="page-subtitle">WHAT OUR PATIENTS SAY</p>
                </div>
            </section>

            <div style={{ padding: '40px 0' }}>
                <Testimonials />
            </div>

            <section className="section container text-center">
                <h3>Leave a Review</h3>
                <p>We value your feedback. Please let us know about your experience.</p>
                <a href="https://www.google.com/search?q=avighna+holistic+care+reviews" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ marginTop: '20px', display: 'inline-block' }}>
                    Review on Google
                </a>
            </section>
        </div>
    );
};

export default Reviews;
