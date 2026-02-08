import React from 'react';
import { Link } from 'react-router-dom';
import { Pill, Users, Brain, HeartPulse } from 'lucide-react';
import './ServiceGrid.css';

const services = [
    {
        icon: <Pill size={40} />,
        title: "Medication Management",
        desc: "Expert psychiatric medication management tailored to your specific needs and genetic profile.",
        link: "/services"
    },
    {
        icon: <Users size={40} />,
        title: "Psychotherapy",
        desc: "Individual, couples, and family counseling to help you navigate life's challenges.",
        link: "/services"
    },
    {
        icon: <Brain size={40} />,
        title: "ADHD Testing",
        desc: "Comprehensive evaluation and treatment plans for Attention Deficit Hyperactivity Disorder.",
        link: "/services"
    },
    {
        icon: <HeartPulse size={40} />,
        title: "Genomind Testing",
        desc: "Genetic testing to identify the most effective treatments with fewer side effects.",
        link: "/services"
    }
];

const ServiceGrid = () => {
    return (
        <section className="section services-section">
            <div className="container">
                <div className="section-header text-center">
                    <h2>Our Services</h2>
                    <p className="section-subtitle">COMPREHENSIVE MENTAL HEALTH CARE</p>
                </div>

                <div className="services-grid">
                    {services.map((service, index) => (
                        <div key={index} className="service-card">
                            <div className="service-icon">
                                {service.icon}
                            </div>
                            <h3>{service.title}</h3>
                            <p>{service.desc}</p>
                            <Link to={service.link} className="service-link">Learn More &rarr;</Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServiceGrid;
