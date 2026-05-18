# 🚀 Controle Operação - Sistema de Gestão Operacional

Sistema web moderno e escalável para gestão operacional de instalações de internet realizadas por técnicos prestadores de serviço.

## 📋 Visão Geral

**Controle Operação** é uma plataforma de gestão operacional que centraliza todas as atividades de instalação de internet, proporcionando visibilidade completa do fluxo operacional, controle financeiro e relatórios em tempo real.

### Funcionalidades Principais

- 📊 **Dashboard Operacional**: Visualização em tempo real de instalações, KPIs e indicadores de produtividade
- 📝 **Cadastro de Atividades**: Registro estruturado de protocolos, clientes e serviços
- 💰 **Controle Financeiro**: Gestão de comissões e faturamento
- 📈 **Relatórios**: Análises por período, técnicos, clientes e financeiro com exportação

## 🛠️ Stack Tecnológico

### Frontend
- **React 18** - UI Library
- **Next.js 15** - Framework full-stack
- **TypeScript** - Tipagem estática
- **TailwindCSS 4** - Estilização utility-first
- **shadcn/ui** - Componentes acessíveis
- **React Hook Form** - Gestão de formulários
- **Zod** - Validação de schemas

### Backend
- **Node.js** - Runtime JavaScript
- **Next.js API Routes** - Endpoints RESTful
- **Prisma ORM** - Acesso a dados type-safe

### Banco de Dados
- **PostgreSQL** - Database relacional

## 🚀 Iniciando o Projeto

### Pré-requisitos
- Node.js 18+
- npm ou yarn
- PostgreSQL 12+

### Instalação

```bash
# 1. Clone o repositório
git clone https://github.com/sena-technologies/controle-operacao.git
cd controle-operacao

# 2. Instale dependências
npm install

# 3. Configure variáveis de ambiente
cp .env.example .env.local

# 4. Configure o banco de dados
# Edite .env.local com suas credenciais PostgreSQL

# 5. Execute migrations Prisma
npx prisma migrate dev --name init

# 6. Inicie o servidor de desenvolvimento
npm run dev
```

O aplicativo estará disponível em [http://localhost:3000](http://localhost:3000)

## 📝 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev              # Inicia servidor de desenvolvimento
npm run build            # Build para produção
npm start                # Inicia servidor de produção
```

## 🌳 Workflow Git

### Branch Strategy
- `main` - Produção
- `develop` - Desenvolvimento
- `feature/*` - Novas funcionalidades
- `bugfix/*` - Correções de bugs

### Fluxo de Trabalho

1. Crie uma branch a partir de `develop`
2. Faça commits atômicos e descritivos
3. Abra um Pull Request para review
4. Após aprovação, merge em `develop`
5. Releases mergeiam `develop` → `main`

## 🔒 Variáveis de Ambiente

Crie um arquivo `.env.local` baseado em `.env.example`

## 📄 Licença

MIT License - veja LICENSE para mais detalhes

## 👥 Time

- **Sena Technologies** - Organização

---

**Status**: 🚀 Em desenvolvimento  
**Última atualização**: Maio 2026
