import React from 'react';

const Input = ({ 
  label,
  error,
  prefix,
  suffix,
  className = '',
  style = {},
  ...props 
}) => {
  const inputStyle = {
    width: '100%',
    padding: prefix || suffix ? 'var(--space-4) var(--space-12)' : 'var(--space-4) var(--space-5)',
    paddingLeft: prefix ? 'var(--space-12)' : 'var(--space-5)',
    paddingRight: suffix ? 'var(--space-12)' : 'var(--space-5)',
    border: `2px solid ${error ? 'var(--color-error-500)' : 'var(--color-gray-300)'}`,
    borderRadius: 'var(--radius-lg)',
    fontFamily: 'var(--font-primary)',
    fontSize: 'var(--text-base)',
    backgroundColor: 'white',
    transition: 'var(--transition-normal)',
    minHeight: '48px',
    ...style
  };

  const focusStyle = {
    outline: 'none',
    borderColor: error ? 'var(--color-error-500)' : 'var(--color-primary-500)',
    boxShadow: error 
      ? '0 0 0 3px rgba(239, 68, 68, 0.1)' 
      : '0 0 0 3px rgba(14, 165, 233, 0.1)'
  };

  return (
    <div className="form-group">
      {label && (
        <label 
          className="form-label"
          style={{
            display: 'block',
            fontSize: 'var(--text-sm)',
            fontWeight: 'var(--font-semibold)',
            color: 'var(--color-gray-700)',
            marginBottom: 'var(--space-2)'
          }}
        >
          {label}
        </label>
      )}
      
      <div style={{ position: 'relative' }}>
        {prefix && (
          <span style={{
            position: 'absolute',
            left: 'var(--space-4)',
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--color-gray-500)',
            fontSize: 'var(--text-base)',
            fontWeight: 'var(--font-semibold)',
            zIndex: 1
          }}>
            {prefix}
          </span>
        )}
        
        <input
          className={`form-input ${className}`}
          style={inputStyle}
          onFocus={(e) => Object.assign(e.target.style, focusStyle)}
          onBlur={(e) => Object.assign(e.target.style, inputStyle)}
          {...props}
        />
        
        {suffix && (
          <span style={{
            position: 'absolute',
            right: 'var(--space-4)',
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--color-gray-500)',
            fontSize: 'var(--text-base)',
            fontWeight: 'var(--font-semibold)',
            zIndex: 1
          }}>
            {suffix}
          </span>
        )}
      </div>
      
      {error && (
        <div style={{
          marginTop: 'var(--space-2)',
          fontSize: 'var(--text-sm)',
          color: 'var(--color-error-600)',
          fontWeight: 'var(--font-medium)'
        }}>
          {error}
        </div>
      )}
    </div>
  );
};

export default Input;