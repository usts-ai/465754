import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SidebarProps {
  isOpen: boolean;
}

interface MenuItem {
  name: string;
  icon: JSX.Element;
  active: boolean;
  notifications?: number;
  subItems?: {
    name: string;
    active: boolean;
  }[];
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen }) => {
  const [expandedItem, setExpandedItem] = useState<string | null>(null);
  
  const menuItems: MenuItem[] = [
    {
      name: 'Tableau de bord',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
      active: true
    },
    {
      name: 'Projets',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      ),
      active: false,
      notifications: 3,
      subItems: [
        { name: 'Tous les projets', active: false },
        { name: 'Ajouter un projet', active: false },
        { name: 'Calendrier', active: false }
      ]
    },
    {
      name: 'Clients',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
      active: false,
      subItems: [
        { name: 'Liste des clients', active: false },
        { name: 'Ajouter un client', active: false }
      ]
    },
    {
      name: 'Facturation',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      active: false,
      notifications: 1
    },
    {
      name: 'Messagerie',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      ),
      active: false,
      notifications: 2
    },
    {
      name: 'Documents',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
      active: false
    },
    {
      name: 'Rapports',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      active: false
    },
    {
      name: 'Paramètres',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      active: false
    }
  ];
  
  const handleItemClick = (itemName: string) => {
    if (expandedItem === itemName) {
      setExpandedItem(null);
    } else {
      setExpandedItem(itemName);
    }
  };
  
  // Sidebar animation variants
  const sidebarVariants = {
    open: { 
      width: '280px',
      transition: { 
        type: 'spring', 
        stiffness: 300, 
        damping: 30 
      } 
    },
    closed: { 
      width: '80px',
      transition: { 
        type: 'spring', 
        stiffness: 300, 
        damping: 30,
        delay: 0.2
      } 
    }
  };
  
  // Item animation variants
  const itemVariants = {
    open: { opacity: 1, x: 0 },
    closed: { opacity: 0, x: -20 }
  };
  
  // SubItem animation variants
  const subItemsVariants = {
    open: {
      height: 'auto',
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
        duration: 0.3,
      }
    },
    closed: {
      height: 0,
      opacity: 0,
      transition: {
        duration: 0.3,
      }
    }
  };

  const subItemVariants = {
    open: { opacity: 1, y: 0 },
    closed: { opacity: 0, y: -10 }
  };
  
  return (
    <motion.aside 
      initial={false}
      animate={isOpen ? 'open' : 'closed'}
      variants={sidebarVariants}
      className={`fixed top-0 left-0 h-screen bg-white border-r border-gray-200 z-20 pt-16 md:pt-20 overflow-hidden shadow-lg`}
    >
      <div className="p-5 h-full">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col h-full"
        >
          <nav className="flex-grow">
            <ul className="space-y-1">
              {menuItems.map((item, index) => (
                <li key={item.name}>
                  <div 
                    className={`group flex items-center cursor-pointer rounded-lg p-2.5 ${
                      item.active ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'
                    }`}
                    onClick={() => item.subItems && handleItemClick(item.name)}
                  >
                    <div className={`flex items-center justify-center h-6 w-6 ${item.active ? 'text-blue-600' : 'text-gray-500 group-hover:text-blue-600'}`}>
                      {item.icon}
                    </div>
                    
                    <AnimatePresence>
                      {isOpen && (
                        <motion.span 
                          variants={itemVariants}
                          initial="closed"
                          animate="open"
                          exit="closed"
                          className={`ml-3 font-medium ${item.active ? 'text-blue-700' : 'text-gray-900 group-hover:text-blue-700'} flex-grow text-sm`}
                        >
                          {item.name}
                        </motion.span>
                      )}
                    </AnimatePresence>
                    
                    {/* Notification Badge */}
                    {item.notifications && isOpen && (
                      <motion.span 
                        variants={itemVariants}
                        initial="closed"
                        animate="open"
                        exit="closed"
                        className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full"
                      >
                        {item.notifications}
                      </motion.span>
                    )}
                    
                    {/* Arrow indicator */}
                    {item.subItems && isOpen && (
                      <motion.svg 
                        variants={itemVariants}
                        initial="closed"
                        animate="open"
                        exit="closed"
                        xmlns="http://www.w3.org/2000/svg" 
                        className={`h-4 w-4 ml-2 transition-transform ${
                          expandedItem === item.name ? 'rotate-180' : 'rotate-0'
                        }`} 
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </motion.svg>
                    )}
                  </div>
                  
                  {/* Sub Items */}
                  {isOpen && item.subItems && (
                    <AnimatePresence>
                      {expandedItem === item.name && (
                        <motion.ul
                          initial="closed"
                          animate="open"
                          exit="closed"
                          variants={subItemsVariants}
                          className="ml-8 mt-1 space-y-1 overflow-hidden"
                        >
                          {item.subItems.map((subItem) => (
                            <motion.li 
                              key={subItem.name}
                              variants={subItemVariants}
                              className={`rounded-md py-1.5 px-2.5 text-sm cursor-pointer ${
                                subItem.active ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50 hover:text-blue-700'
                              }`}
                            >
                              {subItem.name}
                            </motion.li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          
          {/* Bottom Section */}
          <div className="mt-auto pt-6 border-t border-gray-200">
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  variants={itemVariants}
                  initial="closed"
                  animate="open"
                  exit="closed"
                >
                  <div className="flex items-center p-4 bg-blue-50 rounded-lg">
                    <div className="flex-shrink-0">
                      <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                      </svg>
                    </div>
                    <div className="ml-3">
                      <h5 className="text-sm font-medium text-blue-800">Besoin d'aide ?</h5>
                      <p className="text-xs text-blue-700">Contactez notre support</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
