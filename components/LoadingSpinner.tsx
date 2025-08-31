import React from 'react';
import { FiLoader } from 'react-icons/fi';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ 
  size = 'md', 
  text = 'Carregando...' 
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  };

  return (
    <div className="flex flex-col items-center justify-center p-8">
      <FiLoader className={`${sizeClasses[size]} animate-spin text-primary-600 dark:text-primary-400 mb-4`} />
      <p className="text-sm text-gray-600 dark:text-gray-400">{text}</p>
    </div>
  );
};

export default LoadingSpinner;
