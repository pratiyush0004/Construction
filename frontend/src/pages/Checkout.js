/**
 * Checkout Page
 * Order placement with shipping details
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import cartService from '../services/cartService';
import orderService from '../services/orderService';
import { checkUserAuth } from '../services/userAuthService';
import Button from '../components/Button';
import FormInput from '../components/FormInput';
import LoadingSpinner from '../components/LoadingSpinner';
import './Checkout.css';

const Checkout = () => {
    const [cart, setCart] = useState({ items: [], totalAmount: 0 });
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [userData, setUserData] = useState(null);
    const navigate = useNavigate();

    const [shippingAddress, setShippingAddress] = useState({
        fullName: '',
        phone: '',
        email: '',
        address: '',
        city: '',
        state: '',
        pincode: ''
    });
    const [notes, setNotes] = useState('');

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        try {
            const response = await checkUserAuth();
            if (response.isAuthenticated) {
                setUserData(response.data);
                setShippingAddress(prev => ({
                    ...prev,
                    fullName: response.data.name || '',
                    email: response.data.email || '',
                    phone: response.data.phone || ''
                }));
                fetchCart();
            } else {
                navigate('/login');
            }
        } catch (error) {
            navigate('/login');
        }
    };

    const fetchCart = async () => {
        try {
            const data = await cartService.getCart();
            if (!data.items || data.items.length === 0) {
                navigate('/cart');
                return;
            }
            setCart(data);
        } catch (error) {
            console.error('Failed to fetch cart:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        setShippingAddress({
            ...shippingAddress,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);

        try {
            const order = await orderService.createOrder(shippingAddress, notes);
            alert(`Order placed successfully! Order number: ${order.orderNumber}`);
            navigate('/my-orders');
        } catch (error) {
            alert(error);
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return <LoadingSpinner fullPage />;
    }

    const totalWithTax = cart.totalAmount * 1.18;

    return (
        <div className="checkout-page">
            <section className="page-header">
                <div className="container">
                    <h1>Checkout</h1>
                    <p>Complete your order</p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="checkout-container">
                        <div className="checkout-form">
                            <h2>Shipping Details</h2>
                            <form onSubmit={handleSubmit}>
                                <FormInput
                                    label="Full Name"
                                    type="text"
                                    name="fullName"
                                    value={shippingAddress.fullName}
                                    onChange={handleInputChange}
                                    required
                                />
                                <FormInput
                                    label="Phone Number"
                                    type="tel"
                                    name="phone"
                                    value={shippingAddress.phone}
                                    onChange={handleInputChange}
                                    required
                                />
                                <FormInput
                                    label="Email"
                                    type="email"
                                    name="email"
                                    value={shippingAddress.email}
                                    onChange={handleInputChange}
                                    required
                                />
                                <FormInput
                                    label="Delivery Address"
                                    type="text"
                                    name="address"
                                    value={shippingAddress.address}
                                    onChange={handleInputChange}
                                    required
                                    placeholder="Street address, building name, etc."
                                />
                                <div className="form-row">
                                    <FormInput
                                        label="City"
                                        type="text"
                                        name="city"
                                        value={shippingAddress.city}
                                        onChange={handleInputChange}
                                        required
                                    />
                                    <FormInput
                                        label="State"
                                        type="text"
                                        name="state"
                                        value={shippingAddress.state}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                                <FormInput
                                    label="Pincode"
                                    type="text"
                                    name="pincode"
                                    value={shippingAddress.pincode}
                                    onChange={handleInputChange}
                                    required
                                    maxLength="6"
                                />
                                <div className="form-group">
                                    <label>Additional Notes (Optional)</label>
                                    <textarea
                                        value={notes}
                                        onChange={(e) => setNotes(e.target.value)}
                                        rows="4"
                                        placeholder="Any special instructions for delivery..."
                                    />
                                </div>
                                <Button 
                                    type="submit" 
                                    variant="primary" 
                                    fullWidth
                                    disabled={submitting}
                                >
                                    {submitting ? 'Placing Order...' : 'Place Order'}
                                </Button>
                            </form>
                        </div>

                        <div className="order-summary-checkout">
                            <h2>Order Summary</h2>
                            <div className="checkout-items">
                                {cart.items.map((item) => (
                                    <div key={item._id} className="checkout-item">
                                        <div className="checkout-item-info">
                                            <strong>{item.material.name}</strong>
                                            <span>Qty: {item.quantity} {item.material.unit}</span>
                                        </div>
                                        <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="checkout-totals">
                                <div className="summary-row">
                                    <span>Subtotal</span>
                                    <span>₹{cart.totalAmount.toFixed(2)}</span>
                                </div>
                                <div className="summary-row">
                                    <span>Tax (18%)</span>
                                    <span>₹{(cart.totalAmount * 0.18).toFixed(2)}</span>
                                </div>
                                <div className="summary-row total">
                                    <strong>Total</strong>
                                    <strong>₹{totalWithTax.toFixed(2)}</strong>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Checkout;
