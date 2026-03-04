import React from 'react';
import './Contact.css';

function Contact() {
    return (
        <section id="contact" className="section bg-darker">
            <div className="container">
                <h2 className="section-title">Get In Touch</h2>
                <div className="contact-wrapper">
                    <div className="contact-info">
                        <h3>Corporate Headquarters</h3>
                        <p>100 Industrial Parkway<br />Metropolis, NY 10001</p>
                        <p><strong>Phone:</strong> +1 (800) 555-0199</p>
                        <p><strong>Email:</strong> operations@induscorp.com</p>
                    </div>
                    <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                        <input type="text" placeholder="Your Name" required />
                        <input type="email" placeholder="Your Email" required />
                        <textarea placeholder="Message / Inquiry" rows="5" required></textarea>
                        <button type="submit" className="btn">Send Message</button>
                    </form>
                </div>
            </div>
        </section>
    );
}

export default Contact;
