import React from 'react';

/**
 * Card component for containing content with consistent styling
 * 
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Card content
 * @param {string} [props.title] - Card title
 * @param {React.ReactNode} [props.icon] - Icon to display next to the title
 * @param {React.ReactNode} [props.action] - Action element to display in the header (e.g., button)
 * @param {boolean} [props.hoverable=false] - Whether the card should have hover effects
 * @param {string} [props.className] - Additional CSS classes
 */
export const Card = ({
  children,
  title,
  icon,
  action,
  hoverable = false,
  className = '',
  ...rest
}) => {
  const cardClasses = [
    'bg-surface',
    'rounded-lg',
    hoverable ? 'shadow-card hover:shadow-card-hover transition-shadow duration-250' : 'shadow-card',
    'p-card-padding',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={cardClasses} {...rest}>
      {(title || icon || action) && (
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            {icon && <span className="text-accent">{icon}</span>}
            {title && <h3 className="text-lg font-semibold">{title}</h3>}
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      {children}
    </div>
  );
};

/**
 * Card.Header component for card headers with more customization
 */
Card.Header = ({ children, className = '', ...rest }) => {
  return (
    <div className={`flex items-center justify-between mb-4 ${className}`} {...rest}>
      {children}
    </div>
  );
};

/**
 * Card.Body component for card content
 */
Card.Body = ({ children, className = '', ...rest }) => {
  return (
    <div className={className} {...rest}>
      {children}
    </div>
  );
};

/**
 * Card.Footer component for card footers
 */
Card.Footer = ({ children, className = '', ...rest }) => {
  return (
    <div className={`mt-4 pt-4 border-t border-gray-700 ${className}`} {...rest}>
      {children}
    </div>
  );
};

