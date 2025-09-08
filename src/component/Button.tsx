import React from 'react';

// ✅ PERBAIKAN: Menambahkan 'secondary' ke dalam tipe ButtonProps
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'success' | 'danger' | 'secondary';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', isLoading = false, className, ...props }) => {
  // Test dengan style langsung
  const getButtonStyle = () => {
    switch (variant) {
      case 'primary':
        return {
          backgroundColor: '#29335C', // bg-blue-700
          color: 'white',
          padding: '10px 24px',
          borderRadius: '8px',
          border: 'none',
          fontWeight: '500'
        };
      case 'success':
        return {
          backgroundColor: '#16a34a', // bg-green-600
          color: 'white',
          padding: '10px 24px',
          borderRadius: '8px',
          border: 'none',
          fontWeight: '500'
        };
      case 'danger':
        return {
          backgroundColor: '#940606', // bg-green-600
          color: 'white',
          padding: '10px 24px',
          borderRadius: '8px',
          border: 'none',
          fontWeight: '500'
        };
      // dst...
      default:
        return {
          backgroundColor: '#940606',
          color: 'white',
          padding: '10px 24px',
          borderRadius: '8px',
          border: 'none',
          fontWeight: '500'
        };
    }
  };

  return (
    <button
      {...props}
      style={getButtonStyle()} // Test dengan inline style dulu
      disabled={isLoading || props.disabled}
    >
      {children}
    </button>
  );
};
