export type ProjectType = 'Site' | 'Sistema' | 'App' | 'Automação' | 'Agente' | 'Chatbot' | 'Outro';

export type ProjectStatus = 'Concluída' | 'Em andamento' | 'Planejada';

export interface Project {
  id: string;
  name: string;
  type: ProjectType;
  status: ProjectStatus;
  value: number;
  client: string;
  deliveryDate?: string;
  estimatedTime: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectFilters {
  search: string;
  type: ProjectType | 'Todos';
  status: ProjectStatus | 'Todos';
}

export interface DashboardStats {
  total: number;
  completed: number;
  inProgress: number;
  planned: number;
  totalValue: number;
}

