import React from 'react';
import { motion } from 'framer-motion';
import Card from '../ui/Card';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  change?: {
    value: number;
    positive: boolean;
  };
  color?: string;
  delay?: number;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, change, color = 'blue', delay = 0 }) => {
  const colors = {
    blue: 'bg-gradient-to-br from-blue-50 to-blue-100 text-blue-700 border-blue-200',
    green: 'bg-gradient-to-br from-green-50 to-green-100 text-green-700 border-green-200',
    red: 'bg-gradient-to-br from-red-50 to-red-100 text-red-700 border-red-200',
    purple: 'bg-gradient-to-br from-purple-50 to-purple-100 text-purple-700 border-purple-200',
    yellow: 'bg-gradient-to-br from-yellow-50 to-yellow-100 text-yellow-700 border-yellow-200',
  };
  
  return (
    <Card delay={delay} className="border border-gray-100">
      <div className="flex justify-between">
        <div>
          <h3 className="text-sm font-medium text-gray-500">{title}</h3>
          <div className="flex items-baseline mt-1">
            <motion.p 
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 + delay * 0.1 }}
              className="text-2xl font-semibold"
            >
              {value}
            </motion.p>
            {change && (
              <motion.span 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.4 + delay * 0.1 }}
                className={`ml-2 text-sm font-medium ${change.positive ? 'text-green-600' : 'text-red-600'}`}
              >
                {change.positive ? '+' : ''}{change.value}%
              </motion.span>
            )}
          </div>
        </div>
        <div className={`p-3 rounded-lg ${colors[color as keyof typeof colors]}`}>
          {icon}
        </div>
      </div>
    </Card>
  );
};

export default StatCard;
