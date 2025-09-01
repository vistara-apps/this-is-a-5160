import React, { useState, useEffect, createContext, useContext } from 'react';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';

// Create context for toast management
const ToastContext = createContext(null);

/**
 * Toast provider component to manage toast notifications
 */
export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'info', duration = 5000) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type, duration }]);
    return id;
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  const contextValue = {
    toasts,
    addToast,
    removeToast,
  };

  return (
    <ToastContext.Provider value={contextValue}>
      {children}
      <ToastContainer />
    </ToastContext.Provider>
  );
};

/**
 * Hook to use toast functionality
 */
export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  
  return {
    success: (message, duration) => context.addToast(message, 'success', duration),
    error: (message, duration) => context.addToast(message, 'error', duration),
    warning: (message, duration) => context.addToast(message, 'warning', duration),
    info: (message, duration) => context.addToast(message, 'info', duration),
  };
};

/**
 * Toast container component to display all toasts
 */
const ToastContainer = () => {
  const { toasts, removeToast } = useContext(ToastContext);

  return (
    <div className="fixed bottom-0 right-0 p-4 z-50 flex flex-col items-end space-y-2">
      {toasts.map(toast => (
        <Toast
          key={toast.id}
          id={toast.id}
          message={toast.message}
          type={toast.type}
          duration={toast.duration}
          onClose={() => removeToast(toast.id)}
        />
      ))}
    </div>
  );
};

/**
 * Individual toast component
 */
const Toast = ({ id, message, type, duration, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Animate in
    const animateInTimeout = setTimeout(() => {
      setIsVisible(true);
    }, 10);

    // Auto-dismiss
    const dismissTimeout = setTimeout(() => {
      setIsVisible(false);
      
      // Wait for animation to complete before removing
      setTimeout(onClose, 300);
    }, duration);

    return () => {
      clearTimeout(animateInTimeout);
      clearTimeout(dismissTimeout);
    };
  }, [duration, onClose]);

  // Icon based on toast type
  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-success" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-error" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-warning" />;
      case 'info':
      default:
        return <Info className="w-5 h-5 text-info" />;
    }
  };

  // Background color based on toast type
  const getBgColor = () => {
    switch (type) {
      case 'success':
        return 'bg-success/10 border-l-4 border-success';
      case 'error':
        return 'bg-error/10 border-l-4 border-error';
      case 'warning':
        return 'bg-warning/10 border-l-4 border-warning';
      case 'info':
      default:
        return 'bg-info/10 border-l-4 border-info';
    }
  };

  return (
    <div
      className={`transform transition-all duration-300 ease-in-out ${
        isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
      }`}
    >
      <div className={`min-w-[300px] max-w-md rounded-md shadow-lg ${getBgColor()}`}>
        <div className="p-4 flex items-start">
          <div className="flex-shrink-0 mr-3">
            {getIcon()}
          </div>
          <div className="flex-1">
            <p className="text-sm text-white">{message}</p>
          </div>
          <button
            onClick={() => {
              setIsVisible(false);
              setTimeout(onClose, 300);
            }}
            className="ml-4 flex-shrink-0 text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

