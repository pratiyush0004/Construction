/**
 * My Orders Page
 * User's order history
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import orderService from '../services/orderService';
import { checkUserAuth } from '../services/userAuthService';
import LoadingSpinner from '../components/LoadingSpinner';
import './MyOrders.css';

const MyOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        try {
            const response = await checkUserAuth();
            if (response.isAuthenticated) {
                fetchOrders();
            } else {
                navigate('/login');
            }
        } catch (error) {
            navigate('/login');
        }
    };

    const fetchOrders = async () => {
        try {
            const data = await orderService.getUserOrders();
            setOrders(data);
        } catch (error) {
            console.error('Failed to fetch orders:', error);
        } finally {
            setLoading(false);
        }
    };

    const getStatusClass = (status) => {
        switch (status) {
            case 'confirmed':
                return 'status-confirmed';
            case 'pending':
                return 'status-pending';
            case 'rejected':
                return 'status-rejected';
            case 'completed':
                return 'status-completed';
            default:
                return '';
        }
    };

    if (loading) {
        return <LoadingSpinner fullPage />;
    }

    return (
        <div className="my-orders-page">
            <section className="page-header">
                <div className="container">
                    <h1>My Orders</h1>
                    <p>Track your material orders</p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    {orders.length === 0 ? (
                        <div className="no-orders">
                            <h2>No orders yet</h2>
                            <p>Start shopping for building materials</p>
                            <button onClick={() => navigate('/materials')}>Browse Materials</button>
                        </div>
                    ) : (
                        <div className="orders-list">
                            {orders.map((order) => (
                                <div key={order._id} className="order-card">
                                    <div className="order-header">
                                        <div>
                                            <h3>Order #{order.orderNumber}</h3>
                                            <p className="order-date">
                                                {new Date(order.createdAt).toLocaleDateString()}
                                            </p>
                                        </div>
                                        <span className={`order-status ${getStatusClass(order.status)}`}>
                                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                        </span>
                                    </div>
                                    
                                    <div className="order-items">
                                        {order.items.map((item, index) => (
                                            <div key={index} className="order-item">
                                                <span className="item-name">{item.materialName}</span>
                                                <span className="item-qty">Qty: {item.quantity} {item.unit}</span>
                                                <span className="item-price">₹{item.price * item.quantity}</span>
                                            </div>
                                        ))}
                                    </div>
                                    
                                    <div className="order-footer">
                                        <div className="order-address">
                                            <strong>Delivery Address:</strong>
                                            <p>{order.shippingAddress.address}, {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}</p>
                                        </div>
                                        <div className="order-total">
                                            <strong>Total: ₹{order.totalAmount.toFixed(2)}</strong>
                                        </div>
                                    </div>

                                    {order.adminNotes && (
                                        <div className="admin-notes">
                                            <strong>Admin Notes:</strong>
                                            <p>{order.adminNotes}</p>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default MyOrders;
