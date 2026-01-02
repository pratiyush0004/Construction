/**
 * Header Component
 * Navigation bar with responsive menu and user authentication
 */

import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { checkUserAuth, logout } from '../services/userAuthService';
import cartService from '../services/cartService';
import './Header.css';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [userData, setUserData] = useState(null);
    const [showUserMenu, setShowUserMenu] = useState(false);
    const [isGuestMode, setIsGuestMode] = useState(false);
    const [cartItemCount, setCartItemCount] = useState(0);
    const location = useLocation();
    const navigate = useNavigate();

    // Check authentication status on component mount
    useEffect(() => {
        checkAuth();
        // Check if user is in guest mode
        const guestMode = localStorage.getItem('isGuestMode');
        setIsGuestMode(guestMode === 'true');
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [location.pathname]);

    const checkAuth = async () => {
        try {
            const response = await checkUserAuth();
            if (response.isAuthenticated) {
                setIsAuthenticated(true);
                setUserData(response.data);
                // Clear guest mode if user logs in
                localStorage.removeItem('isGuestMode');
                setIsGuestMode(false);
                // Fetch cart count
                fetchCartCount();
            } else {
                setIsAuthenticated(false);
                setUserData(null);
                setCartItemCount(0);
            }
        } catch (error) {
            setIsAuthenticated(false);
            setUserData(null);
            setCartItemCount(0);
        }
    };

    const fetchCartCount = async () => {
        try {
            const cart = await cartService.getCart();
            setCartItemCount(cart.items?.length || 0);
        } catch (error) {
            setCartItemCount(0);
        }
    };

    const handleLogout = async () => {
        try {
            await logout();
            setIsAuthenticated(false);
            setUserData(null);
            setShowUserMenu(false);
            localStorage.removeItem('hasVisited');
            navigate('/login');
        } catch (error) {
            console.error('Logout failed:', error);
        }
    };

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const isActive = (path) => {
        return location.pathname === path ? 'active' : '';
    };

    return (
        <header className="header">
            <div className="container">
                <nav className="nav">
                    <Link to="/home" className="logo">
                        <span className="logo-icon">🏗️</span>
                        <span className="logo-text">R.B CONSTRUCTIONS</span>
                    </Link>

                    <button className="menu-toggle" onClick={toggleMenu}>
                        <span className="hamburger"></span>
                        <span className="hamburger"></span>
                        <span className="hamburger"></span>
                    </button>

                    <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
                        <li className="nav-item">
                            <Link to="/home" className={`nav-link ${isActive('/home')}`} onClick={() => setIsMenuOpen(false)}>
                                Home
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/about" className={`nav-link ${isActive('/about')}`} onClick={() => setIsMenuOpen(false)}>
                                About Us
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/services" className={`nav-link ${isActive('/services')}`} onClick={() => setIsMenuOpen(false)}>
                                Services
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/projects" className={`nav-link ${isActive('/projects')}`} onClick={() => setIsMenuOpen(false)}>
                                Projects
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/materials" className={`nav-link ${isActive('/materials')}`} onClick={() => setIsMenuOpen(false)}>
                                Materials
                            </Link>
                        </li>
                        
                        {isAuthenticated && (
                            <Link to="/cart" className="cart-icon-link">
                                <span className="cart-icon">🛒</span>
                                {cartItemCount > 0 && (
                                    <span className="cart-badge">{cartItemCount}</span>
                                )}
                            </Link>
                        )}
                        
                        {isAuthenticated ? (
                            <div className="user-menu-wrapper">
                                <button 
                                    className="user-button"
                                    onClick={() => setShowUserMenu(!showUserMenu)}
                                >
                                    <span className="user-icon">👤</span>
                                    <span className="user-name">{userData?.name}</span>
                                    <span className="dropdown-arrow">▼</span>
                                </button>
                                {showUserMenu && (
                                    <div className="user-dropdown">
                                        <div className="user-info">
                                            <p className="user-email">{userData?.email}</p>
                                        </div>
                                        <Link to="/my-orders" className="dropdown-link" onClick={() => setShowUserMenu(false)}>
                                            My Orders
                                        </Link>
                                        <button onClick={handleLogout} className="logout-button">
                                            Logout
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <Link to="/login" className="login-button">
                                <span className="login-icon">🔐</span>
                                Login / Sign Up
                            </Link>
                        )}
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;
