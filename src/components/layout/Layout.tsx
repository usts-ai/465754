import React, { useState, ReactNode } from 'react';
import { motion } from 'framer-motion';
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };
  
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header toggleSidebar={toggleSidebar} isSidebarOpen={isSidebarOpen} />
      <Sidebar isOpen={isSidebarOpen} />
      
      <motion.main 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`flex-grow pt-16 md:pt-20 ${isSidebarOpen ? 'ml-80' : 'ml-20'} transition-all duration-300 px-4 md:px-8 py-6 md:py-8`}
      >
        <div className="mx-auto container">
          {children}
        </div>
      </motion.main>
      
      <div className={`transition-all duration-300 ${isSidebarOpen ? 'ml-80' : 'ml-20'}`}>
        <Footer />
      </div>
    </div>
  );
};

export default Layout;
