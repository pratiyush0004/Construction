/**
 * Login/Signup Page Component
 * User and Admin authentication page with toggle between login and signup forms
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { register, userLogin } from '../services/userAuthService';
import authService from '../services/authService';
import Button from '../components/Button';
import FormInput from '../components/FormInput';
import LoadingSpinner from '../components/LoadingSpinner';
import './LoginSignup.css';

function LoginSignup() {
    const [isLogin, setIsLogin] = useState(true);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const navigate = useNavigate();

    // Login form state
    const [loginData, setLoginData] = useState({
        email: '',
        password: ''
    });

    // Signup form state
    const [signupData, setSignupData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: ''
    });

    // Handle login input change
    const handleLoginChange = (e) => {
        setLoginData({
            ...loginData,
            [e.target.name]: e.target.value
        });
        setError('');
    };

    // Handle signup input change
    const handleSignupChange = (e) => {
        setSignupData({
            ...signupData,
            [e.target.name]: e.target.value
        });
        setError('');
    };

    // Handle login submit
    const handleLoginSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const emailOrUsername = loginData.email.trim();
            
            // Check if input is email format or username
            const isEmail = emailOrUsername.includes('@');
            
            if (isEmail) {
                // User login with email
                await userLogin(loginData);
                setSuccess('Login successful! Redirecting...');
            } else {
                // Admin login with username
                await authService.login(emailOrUsername, loginData.password);
                setSuccess('Admin login successful! Redirecting...');
            }
            
            localStorage.setItem('hasVisited', 'true');
            setTimeout(() => {
                navigate('/home');
            }, 1500);
        } catch (err) {
            setError(err.response?.data?.message || err.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    // Handle signup submit
    const handleSignupSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Validate passwords match
        if (signupData.password !== signupData.confirmPassword) {
            setError('Passwords do not match');
            setLoading(false);
            return;
        }

        try {
            const { confirmPassword, ...dataToSend } = signupData;
            await register(dataToSend);
            setSuccess('Registration successful! Redirecting...');
            localStorage.setItem('hasVisited', 'true');
            setTimeout(() => {
                navigate('/home');
            }, 1500);
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    };

    // Toggle between login and signup
    const toggleMode = () => {
        setIsLogin(!isLogin);
        setError('');
        setSuccess('');
    };

    // Skip to home
    const skipToHome = () => {
        localStorage.setItem('hasVisited', 'true');
        localStorage.setItem('isGuestMode', 'true');
        navigate('/home');
    };

    return (
        <div className="login-signup-page">
            <div className="login-signup-container">
                <div className="login-signup-header">
                    <h1>{isLogin ? 'Welcome Back' : 'Create Account'}</h1>
                    <p>
                        {isLogin 
                            ? 'Sign in to access all features' 
                            : 'Join us to get started with our services'}
                    </p>
                </div>

                {error && <div className="error-message">{error}</div>}
                {success && <div className="success-message">{success}</div>}

                {loading ? (
                    <LoadingSpinner />
                ) : (
                    <>
                        {isLogin ? (
                            <form onSubmit={handleLoginSubmit} className="auth-form">
                                <FormInput
                                    label="Email or Username"
                                    type="text"
                                    name="email"
                                    value={loginData.email}
                                    onChange={handleLoginChange}
                                    required
                                    placeholder="Enter your email or username (admin)"
                                />
                                <FormInput
                                    label="Password"
                                    type="password"
                                    name="password"
                                    value={loginData.password}
                                    onChange={handleLoginChange}
                                    required
                                    placeholder="Enter your password"
                                />
                                <Button type="submit" variant="primary" fullWidth>
                                    Login
                                </Button>
                            </form>
                        ) : (
                            <form onSubmit={handleSignupSubmit} className="auth-form">
                                <FormInput
                                    label="Full Name"
                                    type="text"
                                    name="name"
                                    value={signupData.name}
                                    onChange={handleSignupChange}
                                    required
                                    placeholder="Enter your full name"
                                />
                                <FormInput
                                    label="Email"
                                    type="email"
                                    name="email"
                                    value={signupData.email}
                                    onChange={handleSignupChange}
                                    required
                                    placeholder="Enter your email"
                                />
                                <FormInput
                                    label="Phone Number"
                                    type="tel"
                                    name="phone"
                                    value={signupData.phone}
                                    onChange={handleSignupChange}
                                    placeholder="Enter 10-digit phone number"
                                    pattern="[0-9]{10}"
                                />
                                <FormInput
                                    label="Password"
                                    type="password"
                                    name="password"
                                    value={signupData.password}
                                    onChange={handleSignupChange}
                                    required
                                    placeholder="Enter password (min 6 characters)"
                                    minLength="6"
                                />
                                <FormInput
                                    label="Confirm Password"
                                    type="password"
                                    name="confirmPassword"
                                    value={signupData.confirmPassword}
                                    onChange={handleSignupChange}
                                    required
                                    placeholder="Confirm your password"
                                />
                                <Button type="submit" variant="primary" fullWidth>
                                    Sign Up
                                </Button>
                            </form>
                        )}

                        <div className="auth-toggle">
                            <p>
                                {isLogin ? "Don't have an account? " : "Already have an account? "}
                                <button onClick={toggleMode} className="toggle-button">
                                    {isLogin ? 'Sign Up' : 'Login'}
                                </button>
                            </p>
                        </div>

                        <div className="skip-section">
                            <button onClick={skipToHome} className="skip-button">
                                Continue as Guest →
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

export default LoginSignup;
