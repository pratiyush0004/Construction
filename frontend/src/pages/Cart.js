/**
 * Cart Page
 * Shopping cart view with item management
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import cartService from '../services/cartService';
import { checkUserAuth } from '../services/userAuthService';
import Button from '../components/Button';
import LoadingSpinner from '../components/LoadingSpinner';
import './Cart.css';

const Cart = () => {
    const [cart, setCart] = useState({ items: [], totalAmount: 0 });
    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        try {
            const response = await checkUserAuth();
            if (response.isAuthenticated) {
                setIsAuthenticated(true);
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
            setCart(data);
        } catch (error) {
            console.error('Failed to fetch cart:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleQuantityChange = async (materialId, newQuantity) => {
        try {
            const updatedCart = await cartService.updateCartItem(materialId, newQuantity);
            setCart(updatedCart);
        } catch (error) {
            alert(error);
        }
    };

    const handleRemoveItem = async (materialId) => {
        try {
            const updatedCart = await cartService.removeFromCart(materialId);
            setCart(updatedCart);
        } catch (error) {
            alert('Failed to remove item');
        }
    };

    const handleCheckout = () => {
        if (cart.items.length === 0) {
            alert('Your cart is empty');
            return;
        }
        navigate('/checkout');
    };

    if (loading) {
        return <LoadingSpinner fullPage />;
    }

    return (
        <div className="cart-page">
            <section className="page-header">
                <div className="container">
                    <h1>Shopping Cart</h1>
                    <p>{cart.items.length} items in your cart</p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    {cart.items.length === 0 ? (
                        <div className="empty-cart">
                            <h2>Your cart is empty</h2>
                            <p>Add some materials to get started</p>
                            <Button onClick={() => navigate('/materials')}>
                                Browse Materials
                            </Button>
                        </div>
                    ) : (
                        <div className="cart-container">
                            <div className="cart-items">
                                {cart.items.map((item) => (
                                    <div key={item._id} className="cart-item">
                                        <img 
                                            src={item.material.image} 
                                            alt={item.material.name}
                                            className="cart-item-image"
                                        />
                                        <div className="cart-item-details">
                                            <h3>{item.material.name}</h3>
                                            <p className="cart-item-category">{item.material.category}</p>
                                            <p className="cart-item-price">
                                                ₹{item.price} per {item.material.unit}
                                            </p>
                                            <p className="cart-item-stock">
                                                Stock available: {item.material.stock}
                                            </p>
                                        </div>
                                        <div className="cart-item-quantity">
                                            <button
                                                onClick={() => handleQuantityChange(item.material._id, item.quantity - 1)}
                                                disabled={item.quantity <= 1}
                                            >
                                                -
                                            </button>
                                            <span>{item.quantity}</span>
                                            <button
                                                onClick={() => handleQuantityChange(item.material._id, item.quantity + 1)}
                                                disabled={item.quantity >= item.material.stock}
                                            >
                                                +
                                            </button>
                                        </div>
                                        <div className="cart-item-total">
                                            <p className="item-total">₹{(item.price * item.quantity).toFixed(2)}</p>
                                            <button 
                                                className="remove-btn"
                                                onClick={() => handleRemoveItem(item.material._id)}
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            
                            <div className="cart-summary">
                                <h2>Order Summary</h2>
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
                                    <strong>₹{(cart.totalAmount * 1.18).toFixed(2)}</strong>
                                </div>
                                <Button 
                                    variant="primary" 
                                    fullWidth
                                    onClick={handleCheckout}
                                >
                                    Proceed to Checkout
                                </Button>
                                <Button 
                                    variant="secondary" 
                                    fullWidth
                                    onClick={() => navigate('/materials')}
                                >
                                    Continue Shopping
                                </Button>
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Cart;
