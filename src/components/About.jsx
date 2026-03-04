import React from 'react';
import './About.css';

function About() {
    return (
        <section id="about" className="section bg-darker">
            <div className="container about-container">
                <div className="about-image">
                    <img src="https://images.unsplash.com/photo-1581092335397-9583eb92d232?ixlib=rb-4.0.3&auto=format&fit=crop&w=900&q=80" alt="Industrial Facility" />
                </div>
                <div className="about-text">
                    <h2 className="section-title" style={{ textAlign: 'left' }}>About Us</h2>
                    <p>We are a leading heavy-industry operator specializing in advanced manufacturing and precision engineering. For over two decades, INDUSCORP has redefined the standards of industrial excellence.</p>
                    <p>Our commitment to safety, innovation, and uncompromising quality ensures that every project we undertake is engineered to withstand the test of time.</p>
                    <div className="stats">
                        <div className="stat-item">
                            <h3>20+</h3>
                            <span>Years Exp</span>
                        </div>
                        <div className="stat-item">
                            <h3>500+</h3>
                            <span>Projects</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;
