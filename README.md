# Nexo - Sistema de Gestão de Tarefas Acadêmicas

Um sistema completo para estudantes organizarem suas tarefas acadêmicas, provas e trabalhos com alertas de prazo e filtros por disciplina.

## 🚀 Tecnologias Utilizadas

- **Frontend**: React 19, Next.js 15, TailwindCSS
- **Backend**: Next.js API Routes
- **Banco de Dados**: PostgreSQL com Prisma ORM
- **Autenticação**: JWT (JSON Web Tokens)
- **Ícones**: Lucide React
- **Criptografia**: bcryptjs

## 📋 Funcionalidades

### ✅ Implementadas
- **Autenticação completa**: Login e registro de usuários
- **CRUD de tarefas**: Criar, ler, atualizar e excluir tarefas
- **Gestão de disciplinas**: Organização por matérias
- **Filtros avançados**: Por status (todas, pendentes, concluídas, atrasadas)
- **Sistema de prioridades**: Baixa, média, alta e urgente
- **Alertas de prazo**: Notificações para tarefas próximas do vencimento
- **Interface responsiva**: Design otimizado para desktop e mobile
- **Dashboard intuitivo**: Estatísticas e visão geral das tarefas

### 🎯 Tipos de Tarefa Suportados
- Provas
- Trabalhos
- Projetos
- Apresentações
- Estudos
- Outros

## 🛠️ Instalação e Configuração

### Pré-requisitos
- Node.js 18+ 
- PostgreSQL
- npm ou yarn

### 1. Instalar dependências
```bash
npm install
```

### 2. Configurar banco de dados
1. Crie um banco PostgreSQL
2. Configure a variável `DATABASE_URL` no arquivo `.env`
3. Execute as migrações:
```bash
npx prisma migrate dev
npx prisma generate
```

### 3. Configurar variáveis de ambiente
Edite o arquivo `.env` com suas configurações:
```env
DATABASE_URL="postgresql://usuario:senha@localhost:5432/nexo_db"
NEXTAUTH_SECRET="sua-chave-secreta"
NEXTAUTH_URL="http://localhost:3000"
JWT_SECRET="sua-jwt-secret"
```

### 4. Executar em desenvolvimento
```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:3000`

## 📁 Estrutura do Projeto

```
nexo/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/          # APIs de autenticação
│   │   │   ├── tasks/         # APIs de tarefas
│   │   │   └── subjects/      # APIs de disciplinas
│   │   ├── login/             # Página de login
│   │   ├── register/          # Página de registro
│   │   ├── layout.js          # Layout principal
│   │   └── page.js            # Dashboard principal
│   ├── components/
│   │   ├── TaskModal.js       # Modal para criar/editar tarefas
│   │   └── AlertsPanel.js     # Painel de alertas
│   └── lib/
│       ├── prisma.js          # Configuração do Prisma
│       ├── auth.js            # Utilitários de autenticação
│       └── middleware.js      # Middleware de autenticação
├── prisma/
│   └── schema.prisma          # Schema do banco de dados
├── public/                    # Arquivos estáticos
└── package.json
```

## 🎨 Design e UX

- **Paleta de cores**: Gradientes azul-roxo para um visual moderno
- **Tipografia**: Inter font para legibilidade
- **Componentes**: Cards, modais e botões com hover effects
- **Responsividade**: Layout adaptável para diferentes tamanhos de tela
- **Acessibilidade**: Contraste adequado e navegação por teclado

## 🔐 Segurança

- Senhas criptografadas com bcrypt
- Autenticação via JWT
- Middleware de proteção de rotas
- Validação de dados no frontend e backend
- Sanitização de inputs

## 📊 Banco de Dados

### Modelos Principais

**User (Usuário)**
- id, email, name, password
- Relacionamentos: tarefas e disciplinas

**Subject (Disciplina)**
- id, name, color, userId
- Relacionamento: tarefas

**Task (Tarefa)**
- id, title, description, type, dueDate, completed, priority
- Relacionamentos: usuário e disciplina

## 🚀 Deploy

### Build para produção
```bash
npm run build
npm start
```

### Variáveis de ambiente para produção
Certifique-se de configurar todas as variáveis necessárias no seu provedor de hosting.

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👨‍💻 Desenvolvido por

Sistema desenvolvido para auxiliar estudantes na organização de suas atividades acadêmicas, promovendo melhor gestão do tempo e produtividade nos estudos.

---

**Nexo** - Conectando você às suas metas acadêmicas! 🎓
