import React, { useState, useEffect } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import './Testimonials.css';

const testimonials = [
    {
        text: "The compassionate care I received at Avighna has truly transformed my life. I finally feel heard and understood.",
        author: "Sarah J.",
        role: "Patient"
    },
    {
        text: "Their holistic approach combined with medication management was exactly what I needed. Highly recommend!",
        author: "Michael T.",
        role: "Patient"
    },
    {
        text: "A warm, welcoming environment where you feel like family. Determining the right treatment plan was a collaborative process.",
        author: "Emily R.",
        role: "Patient"
    }
];

const Testimonials = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    useEffect(() => {
        const interval = setInterval(nextSlide, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="section testimonials-section">
            <div className="container">
                <div className="section-header text-center">
                    <h2>Patient Stories</h2>
                    <p className="section-subtitle">HEAR FROM OUR COMMUNITY</p>
                </div>

                <div className="testimonial-carousel">
                    <button className="nav-btn prev" onClick={prevSlide} aria-label="Previous testimonial">
                        <ChevronLeft size={24} />
                    </button>

                    <div className="testimonial-card">
                        <Quote size={40} className="quote-icon" />
                        <p className="testimonial-text">"{testimonials[currentIndex].text}"</p>
                        <div className="testimonial-author">
                            <h4>{testimonials[currentIndex].author}</h4>
                            <span>{testimonials[currentIndex].role}</span>
                        </div>
                    </div>

                    <button className="nav-btn next" onClick={nextSlide} aria-label="Next testimonial">
                        <ChevronRight size={24} />
                    </button>

                    <div className="dots-container">
                        {testimonials.map((_, index) => (
                            <span
                                key={index}
                                className={`carousel-dot ${index === currentIndex ? 'active' : ''}`}
                                onClick={() => setCurrentIndex(index)}
                            ></span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
