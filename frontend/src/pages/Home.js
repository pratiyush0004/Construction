/**
 * Home Page
 * Landing page with hero, services overview, and CTA
 */

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import Button from '../components/Button';
import Card from '../components/Card';
import serviceService from '../services/serviceService';
import projectService from '../services/projectService';

const Home = () => {
    const [services, setServices] = useState([]);
    const [featuredProjects, setFeaturedProjects] = useState([]);

    useEffect(() => {
        // Fetch services
        serviceService.getAllServices({ active: true })
            .then(response => {
                setServices(response.data.slice(0, 4)); // Get first 4
            })
            .catch(err => console.error('Error fetching services:', err));

        // Fetch featured projects
        projectService.getAllProjects({ featured: true })
            .then(response => {
                setFeaturedProjects(response.data.slice(0, 3)); // Get first 3
            })
            .catch(err => console.error('Error fetching projects:', err));
    }, []);

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-overlay"></div>
                <div className="container hero-content">
                    <h1 className="hero-title slide-up">
                        Building Your Dreams Into Reality
                    </h1>
                    <p className="hero-subtitle slide-up">
                        Professional construction services and premium building materials for your projects
                    </p>
                    <div className="hero-buttons slide-up">
                        <Link to="/services">
                            <Button variant="primary" size="large">
                                Our Services
                            </Button>
                        </Link>
                        <Link to="/contact">
                            <Button variant="secondary" size="large">
                                Get a Quote
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="section why-choose-us">
                <div className="container">
                    <div className="section-title">
                        <h2>Why Choose R.B CONSTRUCTIONS?</h2>
                        <p>We deliver excellence in every project with quality, reliability, and expertise</p>
                    </div>
                    <div className="grid grid-4">
                        <Card className="feature-card">
                            <div className="feature-icon">🏆</div>
                            <h3>Quality Workmanship</h3>
                            <p>Over 15 years of experience in delivering high-quality construction projects</p>
                        </Card>
                        <Card className="feature-card">
                            <div className="feature-icon">⚡</div>
                            <h3>On-Time Delivery</h3>
                            <p>We value your time and ensure projects are completed within agreed timelines</p>
                        </Card>
                        <Card className="feature-card">
                            <div className="feature-icon">💰</div>
                            <h3>Competitive Pricing</h3>
                            <p>Best prices for construction services and building materials without compromising quality</p>
                        </Card>
                        <Card className="feature-card">
                            <div className="feature-icon">🤝</div>
                            <h3>Customer Satisfaction</h3>
                            <p>Your satisfaction is our priority. We work closely with you from start to finish</p>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Services Overview */}
            <section className="section services-section">
                <div className="container">
                    <div className="section-title">
                        <h2>Our Services</h2>
                        <p>Comprehensive construction solutions for all your needs</p>
                    </div>
                    <div className="grid grid-2">
                        {services.map((service) => (
                            <Card key={service._id} className="service-card" hoverable>
                                <div className="service-icon-large">{service.icon}</div>
                                <h3>{service.title}</h3>
                                <p>{service.description.substring(0, 120)}...</p>
                                <Link to="/services">
                                    <Button variant="outline">Learn More</Button>
                                </Link>
                            </Card>
                        ))}
                    </div>
                    <div className="text-center mt-4">
                        <Link to="/services">
                            <Button variant="primary" size="large">
                                View All Services
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Featured Projects */}
            {featuredProjects.length > 0 && (
                <section className="section projects-section bg-light">
                    <div className="container">
                        <div className="section-title">
                            <h2>Featured Projects</h2>
                            <p>Showcasing our best work and successful completions</p>
                        </div>
                        <div className="grid grid-3">
                            {featuredProjects.map((project) => (
                                <Card key={project._id} className="project-card" hoverable>
                                    <div className="project-image">
                                        <img src={project.images[0]} alt={project.title} />
                                        <div className="project-category">{project.category}</div>
                                    </div>
                                    <div className="project-info">
                                        <h3>{project.title}</h3>
                                        <p className="project-location">📍 {project.location}</p>
                                        <p>{project.description.substring(0, 100)}...</p>
                                    </div>
                                </Card>
                            ))}
                        </div>
                        <div className="text-center mt-4">
                            <Link to="/projects">
                                <Button variant="secondary" size="large">
                                    View All Projects
                                </Button>
                            </Link>
                        </div>
                    </div>
                </section>
            )}

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <h2>Ready to Start Your Project?</h2>
                    <p>Get in touch with us today for a free consultation and quote</p>
                    <div className="cta-buttons">
                        <Link to="/contact">
                            <Button variant="secondary" size="large">
                                Contact Us
                            </Button>
                        </Link>
                        <Link to="/materials">
                            <Button variant="outline" size="large">
                                Browse Materials
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
