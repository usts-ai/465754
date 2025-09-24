import React from 'react';
import { motion } from 'framer-motion';
import Card from '../ui/Card';
import { Message } from '../../data/mockData';
import Button from '../ui/Button';

interface RecentMessagesProps {
  messages: Message[];
  title?: string;
  delay?: number;
}

const RecentMessages: React.FC<RecentMessagesProps> = ({ 
  messages, 
  title = 'Messages récents', 
  delay = 0
}) => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2 + delay * 0.1,
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };

  // Format time (could be expanded to handle different formats)
  const formatTime = (timeString: string) => {
    return timeString;
  };

  return (
    <Card delay={delay}>
      <div className="flex justify-between items-center mb-5">
        <motion.h3 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.1 + delay * 0.1 }}
          className="text-lg font-semibold"
        >
          {title}
        </motion.h3>
        <motion.span 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.2 + delay * 0.1 }}
          className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-1 rounded-full"
        >
          {messages.filter(m => !m.read).length} non lu(s)
        </motion.span>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-4"
      >
        {messages.map((message) => (
          <motion.div 
            key={message.id} 
            variants={item}
            className={`flex gap-4 p-3 rounded-lg ${message.read ? 'bg-white' : 'bg-blue-50'} border border-gray-100`}
          >
            <div className="shrink-0">
              <img 
                src={message.avatar} 
                alt={message.sender} 
                className="h-10 w-10 rounded-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=150&q=80';
                }}
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between">
                <p className="font-medium text-gray-900 truncate">{message.sender}</p>
                <p className="text-xs text-gray-500">{formatTime(message.time)}</p>
              </div>
              <p className="text-sm text-gray-700 mt-1 line-clamp-2">{message.content}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.5 + delay * 0.1 }}
        className="mt-5"
      >
        <Button variant="info" fullWidth>
          Voir tous les messages
        </Button>
      </motion.div>
    </Card>
  );
};

export default RecentMessages;
