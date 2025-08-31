import React, { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/router';
import Layout from '@/components/Layout';
import ProjectCard from '@/components/ProjectCard';
import ProjectForm from '@/components/ProjectForm';
import FilterBar from '@/components/FilterBar';
import { useProjects } from '@/hooks/useProjects';
import { useDebounce } from '@/hooks/useDebounce';
import { Project, ProjectFilters } from '@/types';
import { FiPlus, FiLoader, FiFolder } from 'react-icons/fi';

export default function ProjectsPage() {
  const router = useRouter();
  const { projects, loading, addProject, updateProject, deleteProject, filterProjects, exportData } = useProjects();
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | undefined>();
  const [selectedProject, setSelectedProject] = useState<Project | undefined>();
  const [filters, setFilters] = useState<ProjectFilters>({
    search: '',
    type: 'Todos',
    status: 'Todos',
  });

  // Aplicar filtros da URL
  useEffect(() => {
    const { status, type, search } = router.query;
    
    setFilters(prev => ({
      ...prev,
      status: (status as any) || 'Todos',
      type: (type as any) || 'Todos',
      search: (search as string) || '',
    }));
  }, [router.query]);

  // Atualizar URL quando filtros mudarem
  useEffect(() => {
    const query: any = {};
    
    if (filters.status !== 'Todos') query.status = filters.status;
    if (filters.type !== 'Todos') query.type = filters.type;
    if (filters.search) query.search = filters.search;

    router.push({
      pathname: '/projects',
      query,
    }, undefined, { shallow: true });
  }, [filters, router]);

  const debouncedFilters = useDebounce(filters, 300);
  
  const filteredProjects = useMemo(() => {
    return filterProjects(debouncedFilters);
  }, [filterProjects, debouncedFilters]);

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

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
  };

  if (loading) {
    return (
      <Layout title="Projetos - Organizador de Trabalhos">
        <div className="flex items-center justify-center h-64">
          <FiLoader className="w-8 h-8 animate-spin text-primary-600" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Projetos - Organizador de Trabalhos">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Projetos
            </h1>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Gerencie todos os seus projetos em um só lugar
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

        {/* Filter Bar */}
        <FilterBar
          filters={filters}
          onFiltersChange={setFilters}
          onExport={exportData}
          projectCount={filteredProjects.length}
        />

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 text-center border border-gray-200 dark:border-gray-700">
            <div className="text-gray-400 dark:text-gray-600 mb-4">
              <FiFolder className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              {projects.length === 0 ? 'Nenhum projeto ainda' : 'Nenhum projeto encontrado'}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              {projects.length === 0 
                ? 'Comece criando seu primeiro projeto para organizar seu trabalho.'
                : 'Tente ajustar os filtros para encontrar o que você procura.'
              }
            </p>
            {projects.length === 0 && (
              <button
                onClick={() => setIsFormOpen(true)}
                className="flex items-center px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors mx-auto"
              >
                <FiPlus className="w-5 h-5 mr-2" />
                Criar Primeiro Projeto
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onEdit={handleEditProject}
                onDelete={handleDeleteProject}
                onClick={handleProjectClick}
              />
            ))}
          </div>
        )}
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

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div 
              className="fixed inset-0 transition-opacity bg-black bg-opacity-50" 
              onClick={() => setSelectedProject(undefined)} 
            />

            <div className="inline-block w-full max-w-2xl p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white dark:bg-gray-800 shadow-xl rounded-lg">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {selectedProject.name}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${
                      selectedProject.status === 'Concluída' 
                        ? 'bg-success-50 text-success-600 border-success-200 dark:bg-success-900 dark:text-success-400'
                        : selectedProject.status === 'Em andamento'
                        ? 'bg-warning-50 text-warning-600 border-warning-200 dark:bg-warning-900 dark:text-warning-400'
                        : 'bg-primary-50 text-primary-600 border-primary-200 dark:bg-primary-900 dark:text-primary-400'
                    }`}>
                      {selectedProject.status}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">
                      {selectedProject.type}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedProject(undefined)}
                  className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  ×
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Cliente
                  </label>
                  <p className="text-gray-900 dark:text-white">{selectedProject.client}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Valor
                    </label>
                    <p className="text-gray-900 dark:text-white font-medium">
                      {new Intl.NumberFormat('pt-BR', {
                        style: 'currency',
                        currency: 'BRL',
                      }).format(selectedProject.value)}
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Tempo Estimado
                    </label>
                    <p className="text-gray-900 dark:text-white">{selectedProject.estimatedTime}</p>
                  </div>
                </div>

                {selectedProject.deliveryDate && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Data de Entrega
                    </label>
                    <p className="text-gray-900 dark:text-white">
                      {new Date(selectedProject.deliveryDate).toLocaleDateString('pt-BR')}
                    </p>
                  </div>
                )}

                {selectedProject.description && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Descrição
                    </label>
                    <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                      {selectedProject.description}
                    </p>
                  </div>
                )}

                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex space-x-4">
                    <button
                      onClick={() => {
                        setSelectedProject(undefined);
                        handleEditProject(selectedProject);
                      }}
                      className="flex items-center px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors"
                    >
                      Editar Projeto
                    </button>
                    <button
                      onClick={() => {
                        setSelectedProject(undefined);
                        handleDeleteProject(selectedProject.id);
                      }}
                      className="flex items-center px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
                    >
                      Excluir Projeto
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}

