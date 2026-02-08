import React from 'react';
import Hero from '../components/home/Hero';
import ServiceGrid from '../components/home/ServiceGrid';
import AboutSection from '../components/home/AboutSection';
import Testimonials from '../components/home/Testimonials';

const Home = () => {
    return (
        <div className="home-page">
            <Hero />
            <ServiceGrid />
            <AboutSection />
            <Testimonials />
        </div>
    );
};

export default Home;
