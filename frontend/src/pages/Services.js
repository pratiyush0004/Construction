/**
 * Services Page - List all construction services
 */

import React, { useState, useEffect } from 'react';
import './Services.css';
import Card from '../components/Card';
import serviceService from '../services/serviceService';
import LoadingSpinner from '../components/LoadingSpinner';

const Services = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        serviceService.getAllServices({ active: true })
            .then(response => {
                setServices(response.data);
                setLoading(false);
            })
            .catch(err => {
                console.error('Error:', err);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <LoadingSpinner fullPage />;
    }

    return (
        <div className="services-page">
            <section className="page-header">
                <div className="container">
                    <h1>Our Services</h1>
                    <p>Comprehensive construction solutions for all your needs</p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="services-grid">
                        {services.map((service) => (
                            <Card key={service._id} className="service-detail-card" hoverable>
                                <div className="service-header">
                                    <div className="service-icon-big">{service.icon}</div>
                                    <h3>{service.title}</h3>
                                </div>
                                <p className="service-description">{service.description}</p>
                                {service.features && service.features.length > 0 && (
                                    <div className="service-features">
                                        <h4>Key Features:</h4>
                                        <ul>
                                            {service.features.map((feature, index) => (
                                                <li key={index}>✓ {feature}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </Card>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Services;
