import React from 'react';
import './Contact.css';

const Contact = () => {
    return (
        <section id="contact" className="section">
            <div className="container">
                <h2 className="section-title">Get In Touch</h2>
                <div className="contact-wrapper">
                    <form className="contact-form fade-in">
                        <div className="form-group">
                            <label htmlFor="name">Name</label>
                            <input type="text" id="name" className="form-control" placeholder="Your Name" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input type="email" id="email" className="form-control" placeholder="Your Email" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="message">Message</label>
                            <textarea id="message" className="form-control" placeholder="Your Message"></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Send Message</button>
                    </form>

                    <div className="social-links">
                        <a href="#" className="social-link" title="LinkedIn">in</a>
                        <a href="#" className="social-link" title="GitHub">gh</a>
                        <a href="#" className="social-link" title="Twitter">tw</a>
                        <a href="mailto:email@example.com" className="social-link" title="Email">@</a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
