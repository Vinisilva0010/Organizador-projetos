import { useState, useEffect, useCallback } from 'react';
import { Project, ProjectFilters, DashboardStats } from '@/types';

const STORAGE_KEY = 'horganizar-projects';

export const useProjects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  // Carregar projetos do localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsedProjects = JSON.parse(stored);
        setProjects(parsedProjects);
      }
    } catch (error) {
      console.error('Erro ao carregar projetos:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  // Salvar projetos no localStorage
  const saveToStorage = useCallback((projectsToSave: Project[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projectsToSave));
      setProjects(projectsToSave);
    } catch (error) {
      console.error('Erro ao salvar projetos:', error);
    }
  }, []);

  // Adicionar projeto
  const addProject = useCallback((projectData: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newProject: Project = {
      ...projectData,
      id: typeof crypto !== 'undefined' && crypto.randomUUID 
        ? crypto.randomUUID() 
        : Date.now().toString() + Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const updatedProjects = [...projects, newProject];
    saveToStorage(updatedProjects);
    return newProject;
  }, [projects, saveToStorage]);

  // Atualizar projeto
  const updateProject = useCallback((id: string, updates: Partial<Project>) => {
    const updatedProjects = projects.map(project =>
      project.id === id
        ? { ...project, ...updates, updatedAt: new Date().toISOString() }
        : project
    );
    saveToStorage(updatedProjects);
  }, [projects, saveToStorage]);

  // Excluir projeto
  const deleteProject = useCallback((id: string) => {
    const updatedProjects = projects.filter(project => project.id !== id);
    saveToStorage(updatedProjects);
  }, [projects, saveToStorage]);

  // Filtrar projetos
  const filterProjects = useCallback((filters: ProjectFilters) => {
    return projects.filter(project => {
      const matchesSearch = project.name.toLowerCase().includes(filters.search.toLowerCase()) ||
                           project.client.toLowerCase().includes(filters.search.toLowerCase());
      const matchesType = filters.type === 'Todos' || project.type === filters.type;
      const matchesStatus = filters.status === 'Todos' || project.status === filters.status;

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [projects]);

  // Obter estatísticas do dashboard
  const getStats = useCallback((): DashboardStats => {
    const completed = projects.filter(p => p.status === 'Concluída').length;
    const inProgress = projects.filter(p => p.status === 'Em andamento').length;
    const planned = projects.filter(p => p.status === 'Planejada').length;
    const totalValue = projects.reduce((sum, p) => sum + p.value, 0);

    return {
      total: projects.length,
      completed,
      inProgress,
      planned,
      totalValue,
    };
  }, [projects]);

  // Exportar dados
  const exportData = useCallback((format: 'json' | 'csv') => {
    if (format === 'json') {
      const dataStr = JSON.stringify(projects, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `projetos-${new Date().toISOString().split('T')[0]}.json`;
      link.click();
      URL.revokeObjectURL(url);
    } else if (format === 'csv') {
      const headers = ['Nome', 'Tipo', 'Status', 'Valor', 'Cliente', 'Data de Entrega', 'Tempo Estimado', 'Descrição'];
      const csvContent = [
        headers.join(','),
        ...projects.map(p => [
          `"${p.name}"`,
          `"${p.type}"`,
          `"${p.status}"`,
          p.value,
          `"${p.client}"`,
          `"${p.deliveryDate || ''}"`,
          `"${p.estimatedTime}"`,
          `"${p.description.replace(/"/g, '""')}"`
        ].join(','))
      ].join('\n');

      const dataBlob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `projetos-${new Date().toISOString().split('T')[0]}.csv`;
      link.click();
      URL.revokeObjectURL(url);
    }
  }, [projects]);

  return {
    projects,
    loading,
    addProject,
    updateProject,
    deleteProject,
    filterProjects,
    getStats,
    exportData,
  };
};
