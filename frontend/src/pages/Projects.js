/**
 * Projects Page - Portfolio showcase
 */

import React, { useState, useEffect } from 'react';
import './Projects.css';
import Card from '../components/Card';
import projectService from '../services/projectService';
import LoadingSpinner from '../components/LoadingSpinner';

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState('all');

    const categories = ['all', 'railway', 'bridges', 'roads', 'residential', 'renovation', 'other'];

    useEffect(() => {
        projectService.getAllProjects()
            .then(response => {
                setProjects(response.data);
                setLoading(false);
            })
            .catch(err => {
                console.error('Error:', err);
                setLoading(false);
            });
    }, []);

    const filteredProjects = selectedCategory === 'all'
        ? projects
        : projects.filter(p => p.category === selectedCategory);

    if (loading) {
        return <LoadingSpinner fullPage />;
    }

    return (
        <div className="projects-page">
            <section className="page-header">
                <div className="container">
                    <h1>Our Projects</h1>
                    <p>Showcasing our best work and successful completions</p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    {/* Category Filter */}
                    <div className="category-filter">
                        {categories.map(category => (
                            <button
                                key={category}
                                className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                                onClick={() => setSelectedCategory(category)}
                            >
                                {category.charAt(0).toUpperCase() + category.slice(1)}
                            </button>
                        ))}
                    </div>

                    {/* Projects Grid */}
                    <div className="projects-grid">
                        {filteredProjects.map((project) => (
                            <Card key={project._id} className="project-detail-card" hoverable>
                                <div className="project-images">
                                    <img src={project.images[0]} alt={project.title} />
                                    <span className="project-badge">{project.category}</span>
                                    {project.featured && <span className="featured-badge">Featured</span>}
                                </div>
                                <div className="project-content">
                                    <h3>{project.title}</h3>
                                    <p className="project-meta">
                                        <span>📍 {project.location}</span>
                                        <span>⏱️ {project.duration}</span>
                                    </p>
                                    <p className="project-desc">{project.description}</p>
                                    <div className="project-footer">
                                        <span className="project-client">Client: {project.client}</span>
                                        <span className="project-date">
                                            {new Date(project.completedDate).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
                                        </span>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>

                    {filteredProjects.length === 0 && (
                        <div className="no-projects">
                            <p>No projects found in this category.</p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Projects;
