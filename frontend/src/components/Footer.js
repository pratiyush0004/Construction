/**
 * Footer Component
 * Site footer with links and contact info
 */

import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-section">
                        <h3 className="footer-title">
                            <span className="logo-icon">🏗️</span> R.B CONSTRUCTIONS
                        </h3>
                        <p className="footer-description">
                            Your trusted partner for quality construction and premium building materials.
                            Building dreams, creating futures.
                        </p>
                    </div>

                    <div className="footer-section">
                        <h4 className="footer-heading">Quick Links</h4>
                        <ul className="footer-links">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/services">Services</Link></li>
                            <li><Link to="/projects">Projects</Link></li>
                            <li><Link to="/materials">Materials</Link></li>
                            <li><Link to="/contact">Contact</Link></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4 className="footer-heading">Services</h4>
                        <ul className="footer-links">
                            <li><Link to="/services">House Construction</Link></li>
                            <li><Link to="/services">Renovation</Link></li>
                            <li><Link to="/services">Commercial Projects</Link></li>
                            <li><Link to="/materials">Building Materials</Link></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4 className="footer-heading">Contact Info</h4>
                        <ul className="footer-contact">
                            <li>📞 +91 81097 97524</li>
                            <li>✉️ rambadanpandey49@gmail.com</li>
                            <li>📍 Satna, Madhya Pradesh</li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {currentYear} R.B CONSTRUCTIONS. All rights reserved.</p>
                    <div className="footer-social">
                        <a href="#" className="social-link">Facebook</a>
                        <a href="#" className="social-link">Instagram</a>
                        <a href="#" className="social-link">LinkedIn</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
