import React from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Card from '../ui/Card';

interface LineChartCardProps {
  title: string;
  data: any[];
  dataKey: string;
  height?: number;
  color?: string;
  showGrid?: boolean;
  xAxisDataKey?: string;
  subtitle?: string;
  labels?: string[];
  delay?: number;
}

const LineChartCard: React.FC<LineChartCardProps> = ({
  title,
  data,
  dataKey,
  height = 300,
  color = '#007BFF',
  showGrid = true,
  xAxisDataKey = 'name',
  subtitle,
  labels,
  delay = 0
}) => {
  // Transform data if labels are provided
  const chartData = labels 
    ? data.map((value, index) => ({ [xAxisDataKey]: labels[index], [dataKey]: value })) 
    : data;
  
  return (
    <Card delay={delay}>
      <div className="flex flex-col h-full">
        <div className="flex justify-between items-center mb-4">
          <div>
            <motion.h3 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.1 + delay * 0.1 }}
              className="text-lg font-semibold"
            >
              {title}
            </motion.h3>
            {subtitle && (
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.2 + delay * 0.1 }}
                className="text-sm text-gray-500"
              >
                {subtitle}
              </motion.p>
            )}
          </div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 + delay * 0.1 }}
          className="flex-grow"
          style={{ minHeight: height }}
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
            >
              {showGrid && <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />}
              <XAxis 
                dataKey={xAxisDataKey} 
                tick={{ fontSize: 12, fill: '#6B7280' }}
                axisLine={{ stroke: '#E5E7EB' }}
                tickLine={false}
              />
              <YAxis 
                tick={{ fontSize: 12, fill: '#6B7280' }}
                axisLine={false}
                tickLine={false}
                width={35}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.9)', 
                  border: 'none', 
                  borderRadius: '8px',
                  boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)',
                  padding: '10px 14px'
                }}
                labelStyle={{ fontWeight: 'bold', marginBottom: '5px' }}
              />
              <Line 
                type="monotone" 
                dataKey={dataKey} 
                stroke={color}
                strokeWidth={3}
                dot={{ r: 4, strokeWidth: 2, fill: '#fff' }}
                activeDot={{ r: 6, strokeWidth: 0, fill: color }}
                animationDuration={1500}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </Card>
  );
};

export default LineChartCard;
