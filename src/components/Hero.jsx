import React from 'react';
import './Hero.css';

function Hero() {
    return (
        <section id="hero" className="hero-section">
            <div className="hero-overlay"></div>
            <div className="container hero-content">
                <h1>Building the <span className="highlight">Future</span> of Industry.</h1>
                <p>Premium manufacturing, engineering, and industrial automation solutions.</p>
                <a href="#services" className="btn">Explore Capabilities</a>
            </div>
        </section>
    );
}

export default Hero;
