import React, { forwardRef } from 'react';

/**
 * Input component with label and error handling
 * 
 * @param {Object} props - Component props
 * @param {string} props.id - Input ID
 * @param {string} [props.label] - Input label
 * @param {string} [props.type='text'] - Input type
 * @param {string} [props.placeholder] - Input placeholder
 * @param {string} [props.error] - Error message
 * @param {boolean} [props.disabled] - Whether the input is disabled
 * @param {string} [props.className] - Additional CSS classes for the input
 * @param {string} [props.containerClassName] - Additional CSS classes for the container
 * @param {React.ReactNode} [props.leftIcon] - Icon to display on the left side of the input
 * @param {React.ReactNode} [props.rightIcon] - Icon to display on the right side of the input
 * @param {Function} [props.onChange] - Change handler
 */
export const Input = forwardRef(({
  id,
  label,
  type = 'text',
  placeholder,
  error,
  disabled = false,
  className = '',
  containerClassName = '',
  leftIcon,
  rightIcon,
  onChange,
  ...rest
}, ref) => {
  const inputClasses = [
    'form-input',
    error && 'border border-error focus:ring-error',
    leftIcon && 'pl-10',
    rightIcon && 'pr-10',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={`mb-4 ${containerClassName}`}>
      {label && (
        <label htmlFor={id} className="form-label">
          {label}
        </label>
      )}
      <div className="relative">
        {leftIcon && (
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
            {leftIcon}
          </div>
        )}
        <input
          ref={ref}
          id={id}
          type={type}
          className={inputClasses}
          placeholder={placeholder}
          disabled={disabled}
          onChange={onChange}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? `${id}-error` : undefined}
          {...rest}
        />
        {rightIcon && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-400">
            {rightIcon}
          </div>
        )}
      </div>
      {error && (
        <p id={`${id}-error`} className="form-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

/**
 * Textarea component with label and error handling
 */
export const Textarea = forwardRef(({
  id,
  label,
  placeholder,
  error,
  disabled = false,
  className = '',
  containerClassName = '',
  rows = 3,
  onChange,
  ...rest
}, ref) => {
  const textareaClasses = [
    'form-input resize-y min-h-[80px]',
    error && 'border border-error focus:ring-error',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={`mb-4 ${containerClassName}`}>
      {label && (
        <label htmlFor={id} className="form-label">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        id={id}
        className={textareaClasses}
        placeholder={placeholder}
        disabled={disabled}
        onChange={onChange}
        rows={rows}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? `${id}-error` : undefined}
        {...rest}
      />
      {error && (
        <p id={`${id}-error`} className="form-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
});

Textarea.displayName = 'Textarea';

/**
 * Select component with label and error handling
 */
export const Select = forwardRef(({
  id,
  label,
  options = [],
  error,
  disabled = false,
  className = '',
  containerClassName = '',
  onChange,
  ...rest
}, ref) => {
  const selectClasses = [
    'form-input appearance-none',
    error && 'border border-error focus:ring-error',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={`mb-4 ${containerClassName}`}>
      {label && (
        <label htmlFor={id} className="form-label">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          ref={ref}
          id={id}
          className={selectClasses}
          disabled={disabled}
          onChange={onChange}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? `${id}-error` : undefined}
          {...rest}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-400">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      {error && (
        <p id={`${id}-error`} className="form-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
});

Select.displayName = 'Select';

