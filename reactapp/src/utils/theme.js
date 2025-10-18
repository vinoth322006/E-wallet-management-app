// Centralized theme configuration
export const THEME = {
  // Colors - High contrast for perfect visibility
  colors: {
    primary: {
      50: '#f0f9ff',
      100: '#e0f2fe', 
      500: '#0ea5e9',
      600: '#0284c7',
      700: '#0369a1',
      800: '#075985',
      900: '#0c4a6e'
    },
    gray: {
      50: '#f8fafc',
      100: '#f1f5f9',
      200: '#e2e8f0',
      300: '#cbd5e1',
      400: '#94a3b8',
      500: '#64748b',
      600: '#475569',
      700: '#334155',
      800: '#1e293b',
      900: '#0f172a'
    },
    success: {
      50: '#f0fdf4',
      500: '#22c55e',
      600: '#16a34a',
      700: '#15803d'
    },
    error: {
      50: '#fef2f2',
      500: '#ef4444',
      600: '#dc2626',
      700: '#b91c1c'
    },
    warning: {
      50: '#fffbeb',
      500: '#f59e0b',
      600: '#d97706'
    }
  },

  // Typography - Clear and readable
  typography: {
    fontFamily: {
      primary: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      mono: "'JetBrains Mono', 'Fira Code', monospace"
    },
    fontSize: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem',
      '5xl': '3rem'
    },
    fontWeight: {
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
      extrabold: '800'
    }
  },

  // Spacing - Consistent spacing system
  spacing: {
    1: '0.25rem',
    2: '0.5rem',
    3: '0.75rem',
    4: '1rem',
    5: '1.25rem',
    6: '1.5rem',
    8: '2rem',
    10: '2.5rem',
    12: '3rem',
    16: '4rem',
    20: '5rem'
  },

  // Border radius
  borderRadius: {
    sm: '0.25rem',
    md: '0.375rem',
    lg: '0.5rem',
    xl: '0.75rem',
    '2xl': '1rem',
    full: '9999px'
  },

  // Shadows - Enhanced visibility
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
    '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
  },

  // Transitions
  transitions: {
    fast: '150ms ease-in-out',
    normal: '200ms ease-in-out',
    slow: '300ms ease-in-out'
  }
};

// CSS Custom Properties Generator
export const generateCSSVariables = () => {
  const cssVars = {};
  
  // Colors
  Object.entries(THEME.colors).forEach(([colorName, shades]) => {
    if (typeof shades === 'object') {
      Object.entries(shades).forEach(([shade, value]) => {
        cssVars[`--color-${colorName}-${shade}`] = value;
      });
    }
  });

  // Typography
  Object.entries(THEME.typography.fontSize).forEach(([size, value]) => {
    cssVars[`--text-${size}`] = value;
  });

  Object.entries(THEME.typography.fontWeight).forEach(([weight, value]) => {
    cssVars[`--font-${weight}`] = value;
  });

  cssVars['--font-primary'] = THEME.typography.fontFamily.primary;
  cssVars['--font-mono'] = THEME.typography.fontFamily.mono;

  // Spacing
  Object.entries(THEME.spacing).forEach(([size, value]) => {
    cssVars[`--space-${size}`] = value;
  });

  // Border radius
  Object.entries(THEME.borderRadius).forEach(([size, value]) => {
    cssVars[`--radius-${size}`] = value;
  });

  // Shadows
  Object.entries(THEME.shadows).forEach(([size, value]) => {
    cssVars[`--shadow-${size}`] = value;
  });

  // Transitions
  Object.entries(THEME.transitions).forEach(([speed, value]) => {
    cssVars[`--transition-${speed}`] = value;
  });

  return cssVars;
};

// Component styles
export const COMPONENT_STYLES = {
  button: {
    primary: {
      backgroundColor: 'var(--color-primary-600)',
      color: 'white',
      padding: 'var(--space-3) var(--space-6)',
      borderRadius: 'var(--radius-lg)',
      fontSize: 'var(--text-base)',
      fontWeight: 'var(--font-semibold)',
      border: 'none',
      cursor: 'pointer',
      transition: 'var(--transition-normal)',
      boxShadow: 'var(--shadow-md)'
    },
    secondary: {
      backgroundColor: 'var(--color-gray-100)',
      color: 'var(--color-gray-700)',
      padding: 'var(--space-3) var(--space-6)',
      borderRadius: 'var(--radius-lg)',
      fontSize: 'var(--text-base)',
      fontWeight: 'var(--font-semibold)',
      border: '1px solid var(--color-gray-300)',
      cursor: 'pointer',
      transition: 'var(--transition-normal)'
    }
  },
  
  card: {
    base: {
      backgroundColor: 'white',
      borderRadius: 'var(--radius-xl)',
      padding: 'var(--space-6)',
      boxShadow: 'var(--shadow-lg)',
      border: '1px solid var(--color-gray-200)'
    },
    premium: {
      background: 'linear-gradient(135deg, var(--color-primary-600), var(--color-primary-700))',
      color: 'white',
      borderRadius: 'var(--radius-xl)',
      padding: 'var(--space-8)',
      boxShadow: 'var(--shadow-2xl)'
    }
  },

  input: {
    base: {
      width: '100%',
      padding: 'var(--space-4) var(--space-5)',
      border: '2px solid var(--color-gray-300)',
      borderRadius: 'var(--radius-lg)',
      fontSize: 'var(--text-base)',
      fontFamily: 'var(--font-primary)',
      transition: 'var(--transition-normal)',
      backgroundColor: 'white'
    }
  },

  alert: {
    success: {
      backgroundColor: 'var(--color-success-50)',
      color: 'var(--color-success-700)',
      border: '1px solid var(--color-success-200)',
      borderRadius: 'var(--radius-lg)',
      padding: 'var(--space-4) var(--space-5)',
      fontSize: 'var(--text-base)',
      fontWeight: 'var(--font-medium)'
    },
    error: {
      backgroundColor: 'var(--color-error-50)',
      color: 'var(--color-error-700)',
      border: '1px solid var(--color-error-200)',
      borderRadius: 'var(--radius-lg)',
      padding: 'var(--space-4) var(--space-5)',
      fontSize: 'var(--text-base)',
      fontWeight: 'var(--font-medium)'
    }
  }
};

export default THEME;