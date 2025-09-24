import React, { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: ReactNode;
  className?: string;
  hoverEffect?: boolean;
  delay?: number;
}

const Card: React.FC<CardProps> = ({ children, className = '', hoverEffect = true, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: delay * 0.1 }}
      className={`bg-white rounded-xl shadow-lg p-5 ${
        hoverEffect ? 'transition-all duration-300 hover:shadow-xl transform hover:-translate-y-1' : ''
      } ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default Card;
