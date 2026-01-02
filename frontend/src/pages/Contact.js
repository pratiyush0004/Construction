/**
 * Contact Page
 * Contact form and company information
 */

import React, { useState } from 'react';
import './Contact.css';
import FormInput from '../components/FormInput';
import Button from '../components/Button';
import inquiryService from '../services/inquiryService';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        // Clear error for this field
        if (errors[e.target.name]) {
            setErrors({
                ...errors,
                [e.target.name]: ''
            });
        }
    };

    const validate = () => {
        const newErrors = {};

        if (!formData.name.trim() || formData.name.length < 2) {
            newErrors.name = 'Name must be at least 2 characters';
        }

        const emailRegex = /^\S+@\S+\.\S+$/;
        if (!emailRegex.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }

        const phoneRegex = /^[0-9]{10}$/;
        if (!phoneRegex.test(formData.phone.replace(/\s|-/g, ''))) {
            newErrors.phone = 'Please enter a valid 10-digit phone number';
        }

        if (!formData.subject.trim() || formData.subject.length < 3) {
            newErrors.subject = 'Subject must be at least 3 characters';
        }

        if (!formData.message.trim() || formData.message.length < 10) {
            newErrors.message = 'Message must be at least 10 characters';
        }

        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validate
        const newErrors = validate();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setLoading(true);
        setError('');
        setSuccess(false);

        try {
            await inquiryService.submitInquiry({
                ...formData,
                inquiryType: 'general'
            });

            setSuccess(true);
            setFormData({
                name: '',
                email: '',
                phone: '',
                subject: '',
                message: ''
            });

            // Clear success message after 5 seconds
            setTimeout(() => setSuccess(false), 5000);
        } catch (err) {
            setError(err.message || 'Failed to submit inquiry. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="contact-page">
            {/* Page Header */}
            <section className="page-header">
                <div className="container">
                    <h1>Contact Us</h1>
                    <p>Get in touch with us for any inquiries or quotes</p>
                </div>
            </section>

            {/* Contact Section */}
            <section className="section">
                <div className="container">
                    <div className="contact-grid">
                        {/* Contact Form */}
                        <div className="contact-form-container">
                            <h2>Send Us a Message</h2>
                            <p className="form-description">
                                Fill out the form below and we'll get back to you as soon as possible.
                            </p>

                            {success && (
                                <div className="alert alert-success">
                                    ✓ Thank you! Your message has been sent successfully. We'll contact you soon.
                                </div>
                            )}

                            {error && (
                                <div className="alert alert-error">
                                    ✗ {error}
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="contact-form">
                                <FormInput
                                    label="Your Name"
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="John Doe"
                                    required
                                    error={errors.name}
                                />

                                <FormInput
                                    label="Email Address"
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="john@example.com"
                                    required
                                    error={errors.email}
                                />

                                <FormInput
                                    label="Phone Number"
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="8109797524"
                                    required
                                    error={errors.phone}
                                />

                                <FormInput
                                    label="Subject"
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="How can we help you?"
                                    required
                                    error={errors.subject}
                                />

                                <FormInput
                                    label="Message"
                                    type="textarea"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Tell us more about your project or inquiry..."
                                    required
                                    rows={5}
                                    error={errors.message}
                                />

                                <Button
                                    type="submit"
                                    variant="primary"
                                    size="large"
                                    fullWidth
                                    disabled={loading}
                                >
                                    {loading ? 'Sending...' : 'Send Message'}
                                </Button>
                            </form>
                        </div>

                        {/* Contact Information */}
                        <div className="contact-info">
                            <h2>Contact Information</h2>
                            <p>Reach out to us through any of the following channels:</p>

                            <div className="info-card">
                                <div className="info-icon">📞</div>
                                <div className="info-details">
                                    <h4>Phone</h4>
                                    <p>+91 81097 97524</p>
                                    <p>+91 81097 97524</p>
                                </div>
                            </div>

                            <div className="info-card">
                                <div className="info-icon">✉️</div>
                                <div className="info-details">
                                    <h4>Email</h4>
                                    <p>rambadanpandey49@gmail.com</p>
                                </div>
                            </div>

                            <div className="info-card">
                                <div className="info-icon">📍</div>
                                <div className="info-details">
                                    <h4>Address</h4>
                                    <p>Satna, Madhya Pradesh</p>
                                </div>
                            </div>

                            <div className="info-card">
                                <div className="info-icon">⏰</div>
                                <div className="info-details">
                                    <h4>Business Hours</h4>
                                    <p>Monday - Saturday</p>
                                    <p>9:00 AM - 6:00 PM</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
