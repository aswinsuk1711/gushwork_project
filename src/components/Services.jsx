import React from 'react';
import './Services.css';

const services = [
    { title: "Heavy Manufacturing", desc: "State-of-the-art facilities for large-scale industrial production and fabrication.", icon: "🏭" },
    { title: "Precision Engineering", desc: "High-tolerance mechanical engineering for critical aerospace and energy sectors.", icon: "⚙️" },
    { title: "Industrial Automation", desc: "Robotics and automated systems to maximize efficiency and minimize downtime.", icon: "🤖" },
    { title: "Logistics & Supply", desc: "Global end-to-end supply chain management for heavy materials and components.", icon: "🚢" }
];

function Services() {
    return (
        <section id="services" className="section">
            <div className="container">
                <h2 className="section-title">Our Services</h2>
                <div className="services-grid">
                    {services.map((srv, idx) => (
                        <div className="service-card" key={idx}>
                            <div className="service-icon">{srv.icon}</div>
                            <h3>{srv.title}</h3>
                            <p>{srv.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Services;
