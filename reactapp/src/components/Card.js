import React from 'react';

const Card = ({ 
  variant = 'default', 
  children, 
  className = '',
  hover = true,
  ...props 
}) => {
  const baseStyle = {
    backgroundColor: 'white',
    borderRadius: 'var(--radius-xl)',
    boxShadow: 'var(--shadow-lg)',
    border: '1px solid var(--color-gray-200)',
    overflow: 'hidden',
    transition: 'var(--transition-normal)'
  };

  const variantStyles = {
    default: baseStyle,
    premium: {
      ...baseStyle,
      background: 'linear-gradient(135deg, var(--color-primary-600), var(--color-primary-700))',
      color: 'white',
      border: 'none',
      boxShadow: 'var(--shadow-2xl)'
    },
    flat: {
      ...baseStyle,
      boxShadow: 'none',
      border: '1px solid var(--color-gray-200)'
    }
  };

  const hoverStyle = hover ? {
    ':hover': {
      boxShadow: 'var(--shadow-xl)',
      transform: 'translateY(-2px)'
    }
  } : {};

  return (
    <div
      className={`card ${variant !== 'default' ? `card-${variant}` : ''} ${className}`}
      style={{
        ...variantStyles[variant],
        ...hoverStyle
      }}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className = '', ...props }) => (
  <div
    className={`card-header ${className}`}
    style={{
      padding: 'var(--space-6)',
      borderBottom: '1px solid var(--color-gray-200)',
      backgroundColor: 'var(--color-gray-50)'
    }}
    {...props}
  >
    {children}
  </div>
);

export const CardBody = ({ children, className = '', ...props }) => (
  <div
    className={`card-body ${className}`}
    style={{
      padding: 'var(--space-6)'
    }}
    {...props}
  >
    {children}
  </div>
);

export const CardTitle = ({ children, className = '', ...props }) => (
  <h3
    className={`card-title ${className}`}
    style={{
      fontSize: 'var(--text-xl)',
      fontWeight: 'var(--font-bold)',
      color: 'var(--color-gray-900)',
      marginBottom: 'var(--space-2)'
    }}
    {...props}
  >
    {children}
  </h3>
);

export default Card;