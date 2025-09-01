import React from 'react';
import { Loader } from 'lucide-react';

/**
 * Button component with various variants and states
 * 
 * @param {Object} props - Component props
 * @param {string} [props.variant='primary'] - Button variant (primary, secondary, accent, success, danger, outline)
 * @param {string} [props.size='md'] - Button size (sm, md, lg)
 * @param {boolean} [props.isLoading=false] - Whether the button is in loading state
 * @param {boolean} [props.disabled=false] - Whether the button is disabled
 * @param {boolean} [props.fullWidth=false] - Whether the button should take full width
 * @param {React.ReactNode} [props.leftIcon] - Icon to display on the left side of the button
 * @param {React.ReactNode} [props.rightIcon] - Icon to display on the right side of the button
 * @param {string} [props.type='button'] - Button type attribute
 * @param {Function} props.onClick - Click handler
 * @param {React.ReactNode} props.children - Button content
 */
export const Button = ({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  type = 'button',
  onClick,
  className = '',
  children,
  ...rest
}) => {
  // Map variant to class names
  const variantClasses = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    accent: 'btn-accent',
    success: 'btn-success',
    danger: 'btn-danger',
    outline: 'btn-outline',
  };

  // Map size to class names
  const sizeClasses = {
    sm: 'btn-sm',
    md: '',
    lg: 'btn-lg',
  };

  // Combine all classes
  const buttonClasses = [
    'btn',
    variantClasses[variant] || 'btn-primary',
    sizeClasses[size] || '',
    (leftIcon || rightIcon || isLoading) && 'btn-icon',
    fullWidth && 'w-full',
    (disabled || isLoading) && 'btn-disabled',
    className,
  ].filter(Boolean).join(' ');

  return (
    <button
      type={type}
      className={buttonClasses}
      onClick={onClick}
      disabled={disabled || isLoading}
      {...rest}
    >
      {isLoading ? (
        <>
          <Loader className="w-4 h-4 mr-2 animate-spin" />
          <span>{children}</span>
        </>
      ) : (
        <>
          {leftIcon && <span className="mr-2">{leftIcon}</span>}
          <span>{children}</span>
          {rightIcon && <span className="ml-2">{rightIcon}</span>}
        </>
      )}
    </button>
  );
};

