/**
 * About Us Page
 * Company background, experience, and mission
 */

import React from 'react';
import './About.css';
import Card from '../components/Card';

const About = () => {
    return (
        <div className="about-page">
            {/* Page Header */}
            <section className="page-header">
                <div className="container">
                    <h1>About R.B CONSTRUCTIONS</h1>
                    <p>Government Approved Contractor Since 2009</p>
                </div>
            </section>

            {/* Company Overview */}
            <section className="section">
                <div className="container">
                    <div className="about-content">
                        <div className="about-text">
                            <h2>Who We Are</h2>
                            <p>
                                We are a <strong>Government Approved Licensed Contractor</strong> with over <strong>30 years of experience</strong> in
                                executing large-scale infrastructure projects for Indian Railways and various government departments.
                                Our expertise lies in railway station construction, bridges, foot over bridges, road infrastructure,
                                and railway colonies.
                            </p>
                            <p>
                                As a trusted partner of Indian Railways and government bodies, we have successfully completed numerous
                                prestigious projects across multiple railway zones. Our commitment to quality, safety, and timely delivery
                                has made us the preferred contractor for critical infrastructure development.
                            </p>
                            <p>
                                With a proven track record in handling complex government projects, we bring unmatched expertise in
                                railway infrastructure, bridge construction, residential colonies, and comprehensive renovation works.
                                Our team of experienced engineers and skilled workers ensures every project meets the highest standards
                                of quality and compliance.
                            </p>
                        </div>
                        <div className="about-stats">
                            <Card className="stat-card">
                                <h3>200+</h3>
                                <p>Government Projects</p>
                            </Card>
                            <Card className="stat-card">
                                <h3>30+</h3>
                                <p>Years Experience</p>
                            </Card>
                            <Card className="stat-card">
                                <h3>50+</h3>
                                <p>Railway Stations</p>
                            </Card>
                            <Card className="stat-card">
                                <h3>100+</h3>
                                <p>Bridges & FOBs</p>
                            </Card>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="section bg-light">
                <div className="container">
                    <div className="grid grid-2">
                        <Card className="mission-card">
                            <div className="mission-icon">🎯</div>
                            <h3>Our Mission</h3>
                            <p>
                                To deliver world-class infrastructure projects for Indian Railways and government departments
                                with unwavering commitment to quality, safety, and timely completion. We strive to build critical
                                infrastructure that serves the nation and enhances public transportation through technical excellence
                                and professional integrity.
                            </p>
                        </Card>
                        <Card className="mission-card">
                            <div className="mission-icon">👁️</div>
                            <h3>Our Vision</h3>
                            <p>
                                To be the most trusted government contractor for railway and infrastructure development,
                                recognized for our technical expertise, safety standards, and contribution to India's
                                transportation infrastructure. We aim to continue our legacy of excellence in nation-building
                                for generations to come.
                            </p>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="section">
                <div className="container">
                    <div className="section-title">
                        <h2>Our Core Values</h2>
                        <p>The principles that guide everything we do</p>
                    </div>
                    <div className="grid grid-3">
                        <Card className="value-card">
                            <div className="value-icon">✅</div>
                            <h4>Quality</h4>
                            <p>We never compromise on the quality of our work or materials. Excellence is our standard.</p>
                        </Card>
                        <Card className="value-card">
                            <div className="value-icon">🤝</div>
                            <h4>Integrity</h4>
                            <p>Honesty and transparency in all our dealings. We build trust through our actions.</p>
                        </Card>
                        <Card className="value-card">
                            <div className="value-icon">💡</div>
                            <h4>Innovation</h4>
                            <p>Embracing new technologies and methods to deliver better results for our clients.</p>
                        </Card>
                        <Card className="value-card">
                            <div className="value-icon">⏰</div>
                            <h4>Reliability</h4>
                            <p>Delivering projects on time and within budget, every time. Your trust is our priority.</p>
                        </Card>
                        <Card className="value-card">
                            <div className="value-icon">🛡️</div>
                            <h4>Safety</h4>
                            <p>Maintaining the highest safety standards on all our projects to protect everyone.</p>
                        </Card>
                        <Card className="value-card">
                            <div className="value-icon">🌟</div>
                            <h4>Customer Focus</h4>
                            <p>Your satisfaction is our success. We listen, understand, and deliver beyond expectations.</p>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="section bg-primary">
                <div className="container">
                    <h2 className="text-center">Why Choose R.B CONSTRUCTIONS?</h2>
                    <div className="why-choose-grid">
                        <div className="why-item">
                            <h4>✓ Experienced Team</h4>
                            <p>Skilled professionals with years of industry experience</p>
                        </div>
                        <div className="why-item">
                            <h4>✓ Quality Materials</h4>
                            <p>We source and supply only premium grade building materials</p>
                        </div>
                        <div className="why-item">
                            <h4>✓ Competitive Pricing</h4>
                            <p>Best value for money without compromising on quality</p>
                        </div>
                        <div className="why-item">
                            <h4>✓ On-Time Delivery</h4>
                            <p>We respect your time and meet all project deadlines</p>
                        </div>
                        <div className="why-item">
                            <h4>✓ After-Sales Support</h4>
                            <p>Continued support even after project completion</p>
                        </div>
                        <div className="why-item">
                            <h4>✓ Transparent Communication</h4>
                            <p>Regular updates and clear communication throughout</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
