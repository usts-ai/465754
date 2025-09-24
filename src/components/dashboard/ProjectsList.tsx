import React from 'react';
import { motion } from 'framer-motion';
import Card from '../ui/Card';
import { Project } from '../../data/mockData';

interface ProjectsListProps {
  projects: Project[];
  title?: string;
  maxItems?: number;
  delay?: number;
}

const ProjectsList: React.FC<ProjectsListProps> = ({ 
  projects, 
  title = 'Projets en cours', 
  maxItems = 5,
  delay = 0
}) => {
  const displayedProjects = projects.slice(0, maxItems);

  // Animation variants for list items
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

  // Function to determine progress bar color based on progress value
  const getProgressColor = (progress: number) => {
    if (progress < 30) return 'bg-blue-500';
    if (progress < 70) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  // Function to determine status badge color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'En cours':
        return 'bg-blue-100 text-blue-800';
      case 'Terminé':
        return 'bg-green-100 text-green-800';
      case 'En attente':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card delay={delay} className="overflow-hidden">
      <div className="flex justify-between items-center mb-5">
        <motion.h3 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.1 + delay * 0.1 }}
          className="text-lg font-semibold"
        >
          {title}
        </motion.h3>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.1 + delay * 0.1 }}
          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
        >
          Voir tout
        </motion.button>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-4"
      >
        {displayedProjects.map((project) => (
          <motion.div 
            key={project.id} 
            variants={item}
            className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <div className="flex justify-between items-start mb-2">
              <div>
                <h4 className="font-medium text-gray-900">{project.name}</h4>
                <p className="text-sm text-gray-500">Client: {project.client}</p>
              </div>
              <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${getStatusColor(project.status)}`}>
                {project.status}
              </span>
            </div>
            <div className="mt-3">
              <div className="flex justify-between text-xs mb-1">
                <span>Avancement</span>
                <span className="font-medium">{project.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${project.progress}%` }}
                  transition={{ duration: 0.7, delay: 0.4 + delay * 0.1 }}
                  className={`h-full rounded-full ${getProgressColor(project.progress)}`} 
                />
              </div>
            </div>
            <div className="mt-3 flex justify-between text-xs text-gray-500">
              <span>Budget: {project.budget.toLocaleString()} €</span>
              <span>Échéance: {project.deadline}</span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Card>
  );
};

export default ProjectsList;
