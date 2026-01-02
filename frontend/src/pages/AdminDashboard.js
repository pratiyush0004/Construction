/**
 * Admin Dashboard - Complete admin panel
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminDashboard.css';
import Button from '../components/Button';
import LoadingSpinner from '../components/LoadingSpinner';
import authService from '../services/authService';
import inquiryService from '../services/inquiryService';
import materialService from '../services/materialService';
import serviceService from '../services/serviceService';
import projectService from '../services/projectService';
import orderService from '../services/orderService';

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('orders');
    const [loading, setLoading] = useState(true);
    const [inquiries, setInquiries] = useState([]);
    const [materials, setMaterials] = useState([]);
    const [services, setServices] = useState([]);
    const [projects, setProjects] = useState([]);
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        checkAuth();
        fetchData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const checkAuth = async () => {
        try {
            const response = await authService.checkAuth();
            if (!response.isAuthenticated) {
                navigate('/admin/login');
            }
        } catch (err) {
            navigate('/admin/login');
        }
    };

    const fetchData = async () => {
        try {
            const [inq, mat, srv, prj, ord] = await Promise.all([
                inquiryService.getAllInquiries(),
                materialService.getAllMaterials(),
                serviceService.getAllServices(),
                projectService.getAllProjects(),
                orderService.getAllOrders()
            ]);
            setInquiries(inq.data);
            setMaterials(mat.data);
            setServices(srv.data);
            setProjects(prj.data);
            setOrders(ord);
            setLoading(false);
        } catch (err) {
            console.error('Error:', err);
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        try {
            await authService.logout();
            navigate('/admin/login');
        } catch (err) {
            console.error('Logout error:', err);
        }
    };

    const handleDelete = async (type, id) => {
        if (!window.confirm('Are you sure you want to delete this item?')) return;

        try {
            if (type === 'material') await materialService.deleteMaterial(id);
            else if (type === 'service') await serviceService.deleteService(id);
            else if (type === 'order') await orderService.deleteOrder(id);

            fetchData();
            alert('Deleted successfully!');
        } catch (err) {
            alert('Failed to delete');
        }
    };

    const handleOrderStatusUpdate = async (orderId, status, adminNotes) => {
        try {
            await orderService.updateOrderStatus(orderId, status, adminNotes);
            fetchData();
            alert('Order status updated successfully!');
        } catch (err) {
            alert('Failed to update order status');
        }
    };

    if (loading) {
        return <LoadingSpinner fullPage />;
    }

    return (
        <div className="admin-dashboard">
            <div className="dashboard-header">
                <div className="container">
                    <div className="header-content">
                        <h1>🏗️ Admin Dashboard</h1>
                        <Button variant="danger" onClick={handleLogout}>Logout</Button>
                    </div>
                </div>
            </div>

            <div className="container">
                <div className="dashboard-stats">
                    <div className="stat-box">
                        <h3>{orders.length}</h3>
                        <p>Total Orders</p>
                    </div>
                    <div className="stat-box">
                        <h3>{inquiries.length}</h3>
                        <p>Inquiries</p>
                    </div>
                    <div className="stat-box">
                        <h3>{materials.length}</h3>
                        <p>Materials</p>
                    </div>
                    <div className="stat-box">
                        <h3>{services.length}</h3>
                        <p>Services</p>
                    </div>
                    <div className="stat-box">
                        <h3>{projects.length}</h3>
                        <p>Projects</p>
                    </div>
                </div>

                <div className="dashboard-tabs">
                    <button
                        className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
                        onClick={() => setActiveTab('orders')}
                    >
                        Orders ({orders.length})
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'inquiries' ? 'active' : ''}`}
                        onClick={() => setActiveTab('inquiries')}
                    >
                        Inquiries ({inquiries.length})
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'materials' ? 'active' : ''}`}
                        onClick={() => setActiveTab('materials')}
                    >
                        Materials ({materials.length})
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'services' ? 'active' : ''}`}
                        onClick={() => setActiveTab('services')}
                    >
                        Services ({services.length})
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'projects' ? 'active' : ''}`}
                        onClick={() => setActiveTab('projects')}
                    >
                        Projects ({projects.length})
                    </button>
                </div>

                <div className="dashboard-content">
                    {activeTab === 'orders' && (
                        <div className="orders-tab">
                            <h2>Material Orders</h2>
                            <div className="orders-list">
                                {orders.map(order => (
                                    <div key={order._id} className="order-card-admin">
                                        <div className="order-header-admin">
                                            <div>
                                                <h3>Order #{order.orderNumber}</h3>
                                                <p className="order-date">
                                                    {new Date(order.createdAt).toLocaleDateString()} at {new Date(order.createdAt).toLocaleTimeString()}
                                                </p>
                                            </div>
                                            <span className={`order-status-badge ${order.status}`}>
                                                {order.status}
                                            </span>
                                        </div>
                                        
                                        <div className="customer-info">
                                            <strong>Customer:</strong> {order.user.name}<br/>
                                            <strong>Email:</strong> {order.user.email}<br/>
                                            <strong>Phone:</strong> {order.user.phone}
                                        </div>
                                        
                                        <div className="order-items-admin">
                                            <strong>Items:</strong>
                                            {order.items.map((item, idx) => (
                                                <div key={idx} className="order-item-row">
                                                    {item.materialName} - {item.quantity} {item.unit} @ ₹{item.price} = ₹{item.price * item.quantity}
                                                    <span className="item-stock">
                                                        (Stock: {item.material?.stock || 'N/A'})
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                        
                                        <div className="order-address-admin">
                                            <strong>Delivery Address:</strong><br/>
                                            {order.shippingAddress.address}, {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}
                                        </div>
                                        
                                        <div className="order-total-admin">
                                            <strong>Total: ₹{order.totalAmount.toFixed(2)}</strong>
                                        </div>
                                        
                                        {order.status === 'pending' && (
                                            <div className="order-actions-admin">
                                                <Button 
                                                    variant="primary"
                                                    onClick={() => {
                                                        const notes = prompt('Enter admin notes (optional):');
                                                        handleOrderStatusUpdate(order._id, 'confirmed', notes);
                                                    }}
                                                >
                                                    ✓ Confirm Order
                                                </Button>
                                                <Button 
                                                    variant="danger"
                                                    onClick={() => {
                                                        const notes = prompt('Enter reason for rejection:');
                                                        if (notes) handleOrderStatusUpdate(order._id, 'rejected', notes);
                                                    }}
                                                >
                                                    ✗ Reject Order
                                                </Button>
                                            </div>
                                        )}
                                        
                                        {order.status === 'confirmed' && (
                                            <div className="order-actions-admin">
                                                <Button 
                                                    variant="primary"
                                                    onClick={() => handleOrderStatusUpdate(order._id, 'completed', 'Order delivered')}
                                                >
                                                    Mark as Completed
                                                </Button>
                                            </div>
                                        )}
                                        
                                        {order.adminNotes && (
                                            <div className="admin-notes-display">
                                                <strong>Admin Notes:</strong> {order.adminNotes}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'inquiries' && (
                        <div className="inquiries-tab">
                            <h2>Inquiries</h2>
                            <div className="table-container">
                                <table className="data-table">
                                    <thead>
                                        <tr>
                                            <th>Name</th>
                                            <th>Email</th>
                                            <th>Phone</th>
                                            <th>Subject</th>
                                            <th>Type</th>
                                            <th>Status</th>
                                            <th>Date</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {inquiries.map(inq => (
                                            <tr key={inq._id}>
                                                <td>{inq.name}</td>
                                                <td>{inq.email}</td>
                                                <td>{inq.phone}</td>
                                                <td>{inq.subject}</td>
                                                <td><span className="badge">{inq.inquiryType}</span></td>
                                                <td><span className={`status-badge ${inq.status}`}>{inq.status}</span></td>
                                                <td>{new Date(inq.createdAt).toLocaleDateString()}</td>
                                                <td>
                                                    <Button
                                                        variant="danger"
                                                        size="small"
                                                        onClick={() => handleDelete('inquiry', inq._id)}
                                                    >
                                                        Delete
                                                    </Button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {activeTab === 'materials' && (
                        <div className="materials-tab">
                            <div className="tab-header">
                                <h2>Building Materials</h2>
                                <Button variant="primary" disabled>
                                    Add Material
                                </Button>
                            </div>
                            <div className="table-container">
                                <table className="data-table">
                                    <thead>
                                        <tr>
                                            <th>Name</th>
                                            <th>Category</th>
                                            <th>Price</th>
                                            <th>Unit</th>
                                            <th>In Stock</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {materials.map(mat => (
                                            <tr key={mat._id}>
                                                <td>{mat.name}</td>
                                                <td><span className="badge">{mat.category}</span></td>
                                                <td>₹{mat.price}</td>
                                                <td>{mat.unit}</td>
                                                <td>{mat.inStock ? '✓ Yes' : '✗ No'}</td>
                                                <td>
                                                    <Button
                                                        variant="danger"
                                                        size="small"
                                                        onClick={() => handleDelete('material', mat._id)}
                                                    >
                                                        Delete
                                                    </Button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {activeTab === 'services' && (
                        <div className="services-tab">
                            <div className="tab-header">
                                <h2>Construction Services</h2>
                                <Button variant="primary" disabled>
                                    Add Service
                                </Button>
                            </div>
                            <div className="services-list">
                                {services.map(srv => (
                                    <div key={srv._id} className="service-item">
                                        <div>
                                            <h3>{srv.icon} {srv.title}</h3>
                                            <p>{srv.description.substring(0, 100)}...</p>
                                        </div>
                                        <Button
                                            variant="danger"
                                            size="small"
                                            onClick={() => handleDelete('service', srv._id)}
                                        >
                                            Delete
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'projects' && (
                        <div className="projects-tab">
                            <div className="tab-header">
                                <h2>Portfolio Projects</h2>
                                <Button variant="primary" disabled>
                                    Add Project
                                </Button>
                            </div>
                            <div className="projects-list">
                                {projects.map(prj => (
                                    <div key={prj._id} className="project-item">
                                        <div>
                                            <h3>{prj.title}</h3>
                                            <p>{prj.location} | {prj.category}</p>
                                        </div>
                                        <Button
                                            variant="danger"
                                            size="small"
                                            onClick={() => handleDelete('project', prj._id)}
                                        >
                                            Delete
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
