import React from 'react';
import { useTheme } from './ThemeProvider';

const Button = ({ 
  variant = 'primary', 
  size = 'md', 
  children, 
  disabled = false,
  loading = false,
  onClick,
  type = 'button',
  className = '',
  ...props 
}) => {
  const { styles } = useTheme();
  
  const baseStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'var(--space-2)',
    border: 'none',
    borderRadius: 'var(--radius-lg)',
    fontFamily: 'var(--font-primary)',
    fontWeight: 'var(--font-semibold)',
    textDecoration: 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'var(--transition-normal)',
    opacity: disabled ? 0.6 : 1,
    minHeight: size === 'sm' ? '36px' : size === 'lg' ? '52px' : '44px',
    padding: size === 'sm' ? 'var(--space-2) var(--space-4)' : 
             size === 'lg' ? 'var(--space-4) var(--space-8)' : 
             'var(--space-3) var(--space-6)',
    fontSize: size === 'sm' ? 'var(--text-sm)' : 
              size === 'lg' ? 'var(--text-lg)' : 
              'var(--text-base)'
  };

  const variantStyles = {
    primary: {
      background: 'linear-gradient(135deg, var(--color-primary-600), var(--color-primary-700))',
      color: 'white',
      boxShadow: 'var(--shadow-md)'
    },
    secondary: {
      backgroundColor: 'white',
      color: 'var(--color-gray-700)',
      border: '2px solid var(--color-gray-300)',
      boxShadow: 'var(--shadow-sm)'
    },
    success: {
      background: 'linear-gradient(135deg, var(--color-success-600), var(--color-success-700))',
      color: 'white',
      boxShadow: 'var(--shadow-md)'
    },
    danger: {
      background: 'linear-gradient(135deg, var(--color-error-600), var(--color-error-700))',
      color: 'white',
      boxShadow: 'var(--shadow-md)'
    }
  };

  const combinedStyle = {
    ...baseStyle,
    ...variantStyles[variant]
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`btn btn-${variant} ${className}`}
      style={combinedStyle}
      {...props}
    >
      {loading && (
        <div 
          className="loading-spinner" 
          style={{ width: '16px', height: '16px' }}
        />
      )}
      {children}
    </button>
  );
};

export default Button;