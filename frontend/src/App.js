/**
 * Main App Component
 * React Router configuration and route definitions
 */

import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Projects from './pages/Projects';
import Materials from './pages/Materials';
import Contact from './pages/Contact';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import LoginSignup from './pages/LoginSignup';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import MyOrders from './pages/MyOrders';

function App() {
    const [hasVisited, setHasVisited] = useState(false);

    useEffect(() => {
        // Check if user has visited before
        const visited = localStorage.getItem('hasVisited');
        if (visited) {
            setHasVisited(true);
        }
    }, []);

    // Landing page wrapper
    const LandingRedirect = () => {
        if (!hasVisited) {
            return <LoginSignup />;
        }
        return <Navigate to="/home" replace />;
    };

    // Set guest mode when user clicks "Continue as Guest"
    const handleGuestMode = () => {
        localStorage.setItem('isGuestMode', 'true');
        localStorage.setItem('hasVisited', 'true');
        setHasVisited(true);
    };

    return (
        <Router>
            <div className="app">
                <Routes>
                    {/* Landing page - Login/Signup for first-time visitors */}
                    <Route path="/" element={<LandingRedirect />} />
                    <Route path="/login" element={<LoginSignup />} />
                    
                    {/* Main website routes with Header and Footer */}
                    <Route path="/*" element={
                        <>
                            <Header />
                            <main>
                                <Routes>
                                    <Route path="/home" element={<Home />} />
                                    <Route path="/about" element={<About />} />
                                    <Route path="/services" element={<Services />} />
                                    <Route path="/projects" element={<Projects />} />
                                    <Route path="/materials" element={<Materials />} />
                                    <Route path="/contact" element={<Contact />} />
                                    <Route path="/cart" element={<Cart />} />
                                    <Route path="/checkout" element={<Checkout />} />
                                    <Route path="/my-orders" element={<MyOrders />} />
                                    <Route path="/admin/login" element={<AdminLogin />} />
                                    <Route path="/admin/dashboard" element={<AdminDashboard />} />
                                </Routes>
                            </main>
                            <Footer />
                        </>
                    } />
                </Routes>
            </div>
        </Router>
    );
}

export default App;
