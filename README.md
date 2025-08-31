# 📊 Organizador de Trabalhos

Uma aplicação **Progressive Web App (PWA)** moderna construída com **Next.js**, **TypeScript** e **Tailwind CSS** para organizar projetos de automações, sites, apps e agentes.

## ✨ Funcionalidades

### 🏠 Dashboard
- Resumo visual dos projetos (concluídos, em andamento, planejados)
- Contadores estatísticos com valor total
- Projetos recentes
- Ações rápidas

### 📋 Gestão de Projetos
- **Criar/Editar** projetos com formulário completo
- **Filtrar** por tipo, status e pesquisa
- **Visualizar** detalhes em modal
- **Excluir** projetos com confirmação

### 🎯 Tipos de Projeto
- Site
- Sistema  
- App
- Automação
- Agente
- Chatbot
- Outro

### 📊 Status de Projeto
- **Planejada** - Projeto em fase de planejamento
- **Em andamento** - Projeto sendo desenvolvido
- **Concluída** - Projeto finalizado

### 📱 Features Avançadas
- **PWA** - Instalável no celular/desktop
- **Tema escuro/claro** - Alternância automática
- **Export** - Dados para CSV ou JSON
- **LocalStorage** - Dados salvos localmente
- **Responsivo** - Otimizado para mobile

## 🚀 Instalação e Execução

### Pré-requisitos
- Node.js 18+ 
- npm ou yarn

### Passos

1. **Clone o repositório**
```bash
git clone <url-do-repositorio>
cd horganizar-trabalhos
```

2. **Instale as dependências**
```bash
npm install
# ou
yarn install
```

3. **Execute em desenvolvimento**
```bash
npm run dev
# ou  
yarn dev
```

4. **Acesse a aplicação**
```
http://localhost:3000
```

### 🏗️ Build para Produção

```bash
npm run build
npm run start
```

## 🌐 Deploy no Vercel

### Deploy Automático
1. Conecte seu repositório GitHub ao Vercel
2. Configure as variáveis de ambiente (se necessário)
3. Deploy automático a cada push

### Deploy Manual
```bash
npm install -g vercel
vercel
```

## 🛠️ Tecnologias

- **Next.js 14** - Framework React
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização
- **next-pwa** - Progressive Web App
- **React Icons** - Ícones
- **date-fns** - Manipulação de datas

## 📱 PWA Features

- **Instalável** - Adicione à tela inicial
- **Offline** - Funciona sem internet
- **Responsivo** - Mobile-first design
- **Rápido** - Service Worker para cache

## 💾 Armazenamento

- **LocalStorage** - Dados persistem no navegador
- **Sem backend** - 100% client-side
- **Export/Import** - Backup via CSV/JSON

## 🎨 Design

- **Material Design** - Cards com sombras suaves
- **Cores** - Sistema de design consistente
- **Animações** - Transições fluidas
- **Acessibilidade** - Contraste e navegação por teclado

## 📊 Estrutura de Dados

```typescript
interface Project {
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
```

## 📁 Estrutura do Projeto

```
horganizar-trabalhos/
├── components/
│   ├── Layout.tsx          # Layout principal
│   ├── ProjectCard.tsx     # Card do projeto
│   ├── ProjectForm.tsx     # Formulário
│   ├── StatsCard.tsx       # Card de estatísticas
│   └── FilterBar.tsx       # Barra de filtros
├── hooks/
│   ├── useProjects.ts      # CRUD dos projetos
│   └── useTheme.ts         # Tema escuro/claro
├── pages/
│   ├── index.tsx           # Dashboard
│   ├── projects/
│   │   ├── index.tsx       # Lista de projetos
│   │   └── new.tsx         # Novo projeto
│   ├── _app.tsx
│   └── _document.tsx
├── types/
│   └── index.ts            # Tipos TypeScript
├── public/
│   ├── manifest.json       # PWA manifest
│   └── icons/              # Ícones PWA
└── styles/
    └── globals.css         # Estilos globais
```

## 🔧 Configuração Avançada

### PWA
- Service Worker automático (produção)
- Service Worker simples (desenvolvimento)
- Cache estratégico (produção)
- Update prompts

### Temas
- Sistema de cores CSS Variables
- Persistência da preferência
- Detecção automática do sistema

### Performance
- Code splitting automático
- Lazy loading de componentes
- Otimização de bundle

## 📱 Mobile Experience

- **Touch-friendly** - Botões grandes
- **Gestos** - Swipe e tap otimizados
- **Navegação** - Menu lateral responsivo
- **Performance** - Carregamento rápido

## 🐛 Troubleshooting

### PWA não instala
- Verifique HTTPS (necessário em produção)
- Confirme manifest.json está acessível
- Service Worker registrado corretamente
- Em desenvolvimento: usa sw-dev.js
- Em produção: next-pwa gera sw.js automaticamente

### Dados perdidos
- LocalStorage pode ser limpo
- Use export para backup
- Considere IndexedDB para mais robustez

### Performance lenta
- Limpe cache do navegador
- Verifique DevTools Network
- Otimize imagens se adicionadas

## 🚀 Próximas Features

- [ ] Sincronização na nuvem
- [ ] Relatórios avançados
- [ ] Integração com calendário
- [ ] Notificações push
- [ ] Colaboração em equipe

## 📄 Licença

MIT License - Uso livre para projetos pessoais e comerciais.

---

**Desenvolvido com ❤️ para organizar seus projetos de forma simples e eficiente!**

