/**
 * Card Component
 * Reusable card for displaying content
 */

import React from 'react';
import './Card.css';

const Card = ({
    children,
    className = '',
    hoverable = false,
    onClick
}) => {
    const cardClass = `card ${hoverable ? 'card-hoverable' : ''} ${className}`.trim();

    return (
        <div className={cardClass} onClick={onClick}>
            {children}
        </div>
    );
};

export default Card;
