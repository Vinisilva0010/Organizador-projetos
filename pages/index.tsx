import React, { useState } from 'react';
import Layout from '@/components/Layout';
import StatsCard from '@/components/StatsCard';
import ProjectCard from '@/components/ProjectCard';
import ProjectForm from '@/components/ProjectForm';
import { useProjects } from '@/hooks/useProjects';
import Link from 'next/link';
import { 
  FiBarChart2, 
  FiClock, 
  FiCheckCircle, 
  FiDollarSign, 
  FiPlus,
  FiArrowRight,
  FiLoader
} from 'react-icons/fi';
import { Project } from '@/types';

export default function Dashboard() {
  const { projects, loading, addProject, updateProject, deleteProject, getStats } = useProjects();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | undefined>();

  const stats = getStats();
  const recentProjects = projects
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 6);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  const handleAddProject = (projectData: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>) => {
    addProject(projectData);
    setIsFormOpen(false);
  };

  const handleUpdateProject = (id: string, updates: Partial<Project>) => {
    updateProject(id, updates);
    setEditingProject(undefined);
  };

  const handleEditProject = (project: Project) => {
    setEditingProject(project);
  };

  const handleDeleteProject = (id: string) => {
    if (confirm('Tem certeza que deseja excluir este projeto?')) {
      deleteProject(id);
    }
  };

  if (loading) {
    return (
      <Layout title="Dashboard - Organizador de Trabalhos">
        <div className="flex items-center justify-center h-64">
          <FiLoader className="w-8 h-8 animate-spin text-primary-600" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Dashboard - Organizador de Trabalhos">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Dashboard
            </h1>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Visão geral dos seus projetos de automações
            </p>
          </div>
          <button
            onClick={() => setIsFormOpen(true)}
            className="mt-4 sm:mt-0 flex items-center px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors"
          >
            <FiPlus className="w-5 h-5 mr-2" />
            Novo Projeto
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Total de Projetos"
            value={stats.total}
            icon={FiBarChart2}
            color="blue"
          />
          <StatsCard
            title="Concluídos"
            value={stats.completed}
            icon={FiCheckCircle}
            color="green"
          />
          <StatsCard
            title="Em Andamento"
            value={stats.inProgress}
            icon={FiClock}
            color="yellow"
          />
          <StatsCard
            title="Valor Total"
            value={formatCurrency(stats.totalValue)}
            icon={FiDollarSign}
            color="purple"
            subtitle="Soma de todos os projetos"
          />
        </div>

        {/* Recent Projects */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Projetos Recentes
            </h2>
            <Link
              href="/projects"
              className="flex items-center text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 transition-colors"
            >
              Ver todos
              <FiArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

          {recentProjects.length === 0 ? (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 text-center border border-gray-200 dark:border-gray-700">
              <div className="text-gray-400 dark:text-gray-600 mb-4">
                <FiBarChart2 className="w-16 h-16 mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                Nenhum projeto ainda
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Comece criando seu primeiro projeto para organizar seu trabalho.
              </p>
              <button
                onClick={() => setIsFormOpen(true)}
                className="flex items-center px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors mx-auto"
              >
                <FiPlus className="w-5 h-5 mr-2" />
                Criar Primeiro Projeto
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onEdit={handleEditProject}
                  onDelete={handleDeleteProject}
                />
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Ações Rápidas
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Link
              href="/projects/new"
              className="flex items-center p-4 bg-primary-50 hover:bg-primary-100 dark:bg-primary-900 dark:hover:bg-primary-800 rounded-lg transition-colors group"
            >
              <FiPlus className="w-6 h-6 text-primary-600 dark:text-primary-400 mr-3" />
              <div>
                <p className="font-medium text-primary-900 dark:text-primary-100">
                  Novo Projeto
                </p>
                <p className="text-sm text-primary-600 dark:text-primary-400">
                  Adicionar projeto
                </p>
              </div>
            </Link>

            <Link
              href="/projects?status=Em andamento"
              className="flex items-center p-4 bg-yellow-50 hover:bg-yellow-100 dark:bg-yellow-900 dark:hover:bg-yellow-800 rounded-lg transition-colors group"
            >
              <FiClock className="w-6 h-6 text-yellow-600 dark:text-yellow-400 mr-3" />
              <div>
                <p className="font-medium text-yellow-900 dark:text-yellow-100">
                  Em Andamento
                </p>
                <p className="text-sm text-yellow-600 dark:text-yellow-400">
                  {stats.inProgress} projetos
                </p>
              </div>
            </Link>

            <Link
              href="/projects?status=Planejada"
              className="flex items-center p-4 bg-blue-50 hover:bg-blue-100 dark:bg-blue-900 dark:hover:bg-blue-800 rounded-lg transition-colors group"
            >
              <FiBarChart2 className="w-6 h-6 text-blue-600 dark:text-blue-400 mr-3" />
              <div>
                <p className="font-medium text-blue-900 dark:text-blue-100">
                  Planejados
                </p>
                <p className="text-sm text-blue-600 dark:text-blue-400">
                  {stats.planned} projetos
                </p>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Project Form Modal */}
      <ProjectForm
        project={editingProject}
        isOpen={isFormOpen || !!editingProject}
        onClose={() => {
          setIsFormOpen(false);
          setEditingProject(undefined);
        }}
        onSave={handleAddProject}
        onUpdate={handleUpdateProject}
      />
    </Layout>
  );
}

