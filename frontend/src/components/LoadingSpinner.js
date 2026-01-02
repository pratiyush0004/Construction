/**
 * Loading Spinner Component
 */

import React from 'react';
import './LoadingSpinner.css';

const LoadingSpinner = ({ size = 'medium', fullPage = false }) => {
    if (fullPage) {
        return (
            <div className="spinner-overlay">
                <div className={`spinner spinner-${size}`}></div>
            </div>
        );
    }

    return <div className={`spinner spinner-${size}`}></div>;
};

export default LoadingSpinner;
