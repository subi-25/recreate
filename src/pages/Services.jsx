import React from 'react';
import { CheckCircle } from 'lucide-react';
import './Services.css';

const servicesList = [
    {
        title: "Psychiatric Medication Management",
        desc: "Our board-certified psychiatrists and nurse practitioners provide comprehensive evaluations to determine if medication is appropriate for your condition. We carefully monitor effectiveness and side effects.",
        points: ["Depression & Anxiety", "Bipolar Disorder", "Schizophrenia", "Mood Disorders"]
    },
    {
        title: "Psychotherapy & Counseling",
        desc: "We offer evidence-based therapies to help you develop coping strategies, improve relationships, and foster personal growth.",
        points: ["Cognitive Behavioral Therapy (CBT)", "Individual Therapy", "Couples & Family Counseling", "Trauma-Informed Care"]
    },
    {
        title: "ADHD Testing & Treatment",
        desc: "Thorough assessment for Attention Deficit Hyperactivity Disorder in children and adults, followed by a personalized treatment plan.",
        points: ["Comprehensive Evaluation", "Behavioral Interventions", "Medication Management", "School Accommodations Support"]
    },
    {
        title: "Genomind® Genetic Testing",
        desc: "We utilize advanced genetic testing to minimize the trial-and-error process of finding the right medication for your unique genetic makeup.",
        points: ["Personalized Medicine", "Reduced Side Effects", "More Effective Treatment", "Scientific Approach"]
    }
];

const Services = () => {
    return (
        <div className="page-content">
            <section className="section page-header">
                <div className="container text-center">
                    <h1>Our Services</h1>
                    <p className="page-subtitle">EVIDENCE-BASED TREATMENTS FOR YOUR MIND AND SOUL</p>
                </div>
            </section>

            <div className="container">
                <div className="services-list">
                    {servicesList.map((service, index) => (
                        <section key={index} className="section service-item">
                            <div className="service-content">
                                <h2>{service.title}</h2>
                                <p className="service-description">{service.desc}</p>
                                <ul className="service-points">
                                    {service.points.map((point, i) => (
                                        <li key={i}>
                                            <CheckCircle size={18} className="point-icon" />
                                            <span>{point}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </section>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Services;
