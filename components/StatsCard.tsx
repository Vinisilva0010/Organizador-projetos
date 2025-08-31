import React from 'react';
import { IconType } from 'react-icons';

interface StatsCardProps {
  title: string;
  value: number | string;
  icon: IconType;
  color: 'blue' | 'green' | 'yellow' | 'purple';
  subtitle?: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon: Icon, color, subtitle }) => {
  const colorClasses = {
    blue: {
      bg: 'bg-blue-500',
      text: 'text-blue-600',
      iconBg: 'bg-blue-100 dark:bg-blue-900',
    },
    green: {
      bg: 'bg-green-500',
      text: 'text-green-600',
      iconBg: 'bg-green-100 dark:bg-green-900',
    },
    yellow: {
      bg: 'bg-yellow-500',
      text: 'text-yellow-600',
      iconBg: 'bg-yellow-100 dark:bg-yellow-900',
    },
    purple: {
      bg: 'bg-purple-500',
      text: 'text-purple-600',
      iconBg: 'bg-purple-100 dark:bg-purple-900',
    },
  };

  const colors = colorClasses[color];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700 animate-slide-up">
      <div className="flex items-center">
        <div className={`p-3 rounded-lg ${colors.iconBg}`}>
          <Icon className={`w-6 h-6 ${colors.text}`} />
        </div>
        <div className="ml-4 flex-1">
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
            {title}
          </p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {value}
          </p>
          {subtitle && (
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default StatsCard;

