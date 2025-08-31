import React from 'react';
import { useRouter } from 'next/router';
import Layout from '@/components/Layout';
import ProjectForm from '@/components/ProjectForm';
import { useProjects } from '@/hooks/useProjects';
import { Project } from '@/types';

export default function NewProjectPage() {
  const router = useRouter();
  const { addProject } = useProjects();

  const handleSave = (projectData: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>) => {
    addProject(projectData);
    router.push('/projects');
  };

  const handleClose = () => {
    router.push('/projects');
  };

  return (
    <Layout title="Novo Projeto - Organizador de Trabalhos">
      <ProjectForm
        isOpen={true}
        onClose={handleClose}
        onSave={handleSave}
      />
    </Layout>
  );
}
