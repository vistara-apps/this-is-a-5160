import React from 'react';

/**
 * Skeleton component for loading states
 * 
 * @param {Object} props - Component props
 * @param {string} [props.width='100%'] - Width of the skeleton
 * @param {string} [props.height='20px'] - Height of the skeleton
 * @param {string} [props.borderRadius='md'] - Border radius of the skeleton
 * @param {string} [props.className] - Additional CSS classes
 */
export const Skeleton = ({
  width = '100%',
  height = '20px',
  borderRadius = 'md',
  className = '',
  ...rest
}) => {
  const classes = [
    'bg-gray-700',
    'animate-pulse',
    `rounded-${borderRadius}`,
    className
  ].filter(Boolean).join(' ');

  return (
    <div
      className={classes}
      style={{ width, height }}
      {...rest}
    />
  );
};

/**
 * Text skeleton for loading text content
 */
export const TextSkeleton = ({
  lines = 1,
  lastLineWidth = '100%',
  spacing = 'md',
  ...rest
}) => {
  return (
    <div className={`space-y-${spacing}`}>
      {Array.from({ length: lines }).map((_, index) => (
        <Skeleton
          key={index}
          width={index === lines - 1 && lastLineWidth !== '100%' ? lastLineWidth : '100%'}
          {...rest}
        />
      ))}
    </div>
  );
};

/**
 * Card skeleton for loading card content
 */
export const CardSkeleton = ({
  hasHeader = true,
  contentLines = 3,
  hasFooter = false,
  ...rest
}) => {
  return (
    <div className="bg-surface rounded-lg p-card-padding shadow-card" {...rest}>
      {hasHeader && (
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Skeleton width="40px" height="40px" borderRadius="full" />
            <Skeleton width="150px" height="24px" />
          </div>
          <Skeleton width="80px" height="32px" />
        </div>
      )}
      
      <div className="space-y-4">
        <TextSkeleton lines={contentLines} />
      </div>
      
      {hasFooter && (
        <div className="mt-6 pt-4 border-t border-gray-700">
          <div className="flex justify-between">
            <Skeleton width="100px" height="24px" />
            <Skeleton width="80px" height="24px" />
          </div>
        </div>
      )}
    </div>
  );
};

/**
 * Avatar skeleton for loading avatar images
 */
export const AvatarSkeleton = ({
  size = 'md',
  ...rest
}) => {
  const sizeMap = {
    sm: '32px',
    md: '40px',
    lg: '48px',
    xl: '64px',
  };

  return (
    <Skeleton
      width={sizeMap[size] || size}
      height={sizeMap[size] || size}
      borderRadius="full"
      {...rest}
    />
  );
};

