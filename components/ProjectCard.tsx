import React from 'react';
import { Project } from '@/types';

import { FiCalendar, FiClock, FiUser, FiDollarSign, FiEdit, FiTrash2 } from 'react-icons/fi';

interface ProjectCardProps {
  project: Project;
  onEdit: (project: Project) => void;
  onDelete: (id: string) => void;
  onClick?: (project: Project) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onEdit, onDelete, onClick }) => {
  const getStatusColor = (status: Project['status']) => {
    switch (status) {
      case 'Concluída':
        return 'bg-success-50 text-success-600 border-success-200 dark:bg-success-900 dark:text-success-400';
      case 'Em andamento':
        return 'bg-warning-50 text-warning-600 border-warning-200 dark:bg-warning-900 dark:text-warning-400';
      case 'Planejada':
        return 'bg-primary-50 text-primary-600 border-primary-200 dark:bg-primary-900 dark:text-primary-400';
      default:
        return 'bg-gray-50 text-gray-600 border-gray-200 dark:bg-gray-800 dark:text-gray-400';
    }
  };

  const getTypeColor = (type: Project['type']) => {
    const colors = {
      'Site': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
      'Sistema': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
      'App': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
      'Automação': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300',
      'Agente': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
      'Chatbot': 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300',
      'Outro': 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300',
    };
    return colors[type] || colors['Outro'];
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString('pt-BR');
    } catch {
      return dateString;
    }
  };

  return (
    <div 
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 border border-gray-200 dark:border-gray-700 animate-fade-in cursor-pointer"
      onClick={() => onClick?.(project)}
    >
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
              {project.name}
            </h3>
            <div className="flex flex-wrap gap-2">
              <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(project.status)}`}>
                {project.status}
              </span>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getTypeColor(project.type)}`}>
                {project.type}
              </span>
            </div>
          </div>
          
          <div className="flex space-x-2 ml-4">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit(project);
              }}
              className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900 rounded-lg transition-colors"
              title="Editar projeto"
            >
              <FiEdit className="w-4 h-4" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(project.id);
              }}
              className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900 rounded-lg transition-colors"
              title="Excluir projeto"
            >
              <FiTrash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-3">
          <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
            <FiUser className="w-4 h-4 mr-2 flex-shrink-0" />
            <span className="truncate">{project.client}</span>
          </div>

          <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
            <FiDollarSign className="w-4 h-4 mr-2 flex-shrink-0" />
            <span className="font-medium text-green-600 dark:text-green-400">
              {formatCurrency(project.value)}
            </span>
          </div>

          <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
            <FiClock className="w-4 h-4 mr-2 flex-shrink-0" />
            <span>{project.estimatedTime}</span>
          </div>

          {project.deliveryDate && (
            <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
              <FiCalendar className="w-4 h-4 mr-2 flex-shrink-0" />
              <span>{formatDate(project.deliveryDate)}</span>
            </div>
          )}

          {project.description && (
            <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3 mt-3">
              {project.description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
