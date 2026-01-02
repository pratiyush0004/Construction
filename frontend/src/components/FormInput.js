/**
 * Form Input Component
 * Reusable input field with validation
 */

import React from 'react';
import './FormInput.css';

const FormInput = ({
    label,
    type = 'text',
    name,
    value,
    onChange,
    placeholder,
    required = false,
    error,
    disabled = false,
    rows
}) => {
    const InputElement = type === 'textarea' ? 'textarea' : 'input';

    return (
        <div className="form-group">
            {label && (
                <label htmlFor={name} className="form-label">
                    {label} {required && <span className="required">*</span>}
                </label>
            )}
            <InputElement
                type={type !== 'textarea' ? type : undefined}
                id={name}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                required={required}
                disabled={disabled}
                rows={rows}
                className={`form-input ${error ? 'form-input-error' : ''}`}
            />
            {error && <span className="form-error">{error}</span>}
        </div>
    );
};

export default FormInput;
