# StoryLine — Gestão de Tarefas e Produtividade

## 1. Identificação do Projeto
* **Nome do Projeto:** StoryLine (`storyline-frontend`)
* **Descrição da Aplicação:** Aplicação web moderna em React para gerenciamento de tarefas pessoais e acompanhamento de produtividade, oferecendo interface fluida, acolhedora, responsiva e com design system próprio.
* **Objetivo da Aplicação:** Ajudar usuários a organizar rotinas, prioridades e metas diárias de forma simples e intuitiva.
* **Autoria e Contexto:** Desenvolvido por Débora Silva como parte de projeto de estudo (SENAC — Desenvolvedor Full Stack).

---

## 2. Tecnologias Utilizadas
Com base nas dependências e configurações oficiais do projeto (`package.json` e `vite.config.js`):
* **React 19** (`react`, `react-dom`): Biblioteca principal para a interface.
* **Vite**: Empacotador e ambiente de desenvolvimento rápido.
* **React Router DOM v7**: Gerenciamento de rotas e navegação client-side.
* **React Hook Form** & **Zod** (`@hookform/resolvers`): Gerenciamento e validação de formulários.
* **Lucide React**: Biblioteca de ícones vetoriais.
* **Fontes Fontsource**: `@fontsource/montserrat`, `@fontsource/open-sans`, `@fontsource/poppins`, `@fontsource/roboto`.
* **CSS Modules & Design Tokens**: Estilização modular com variáveis CSS customizadas organizadas em tokens.

---

## 3. Funcionalidades Principais
* **Sistema de Autenticação:**
  * Login, cadastro de novos usuários e recuperação de senha.
  * Validação de termos de uso através de modal dedicado.
  * Persistência de sessão utilizando armazenamento local (`localStorage`).
* **Gerenciamento de Tarefas (CRUD):**
  * Criação, edição e exclusão de tarefas.
  * Definição de prioridades (`baixa`, `media`, `alta`, `urgente`) e prazos.
  * Listagem avançada com filtros por status, prioridade, ordenação e busca por texto.
* **Painéis e Estatísticas:**
  * **Dashboard (`/dashboard`):** Resumo estatístico do usuário (Total, Pendentes, Concluídas e Atrasadas) com cartões dedicados (*StatCards*).
  * **Analytics (`/analytics`):** Indicadores visuais de produtividade, taxa de conclusão e histórico dos últimos dias.

---

## 4. Páginas da Aplicação
Mapeadas a partir de `src/routes/routeConfig.jsx`:
* **LandingPage (`/`):** Página inicial de apresentação.
* **LoginPage (`/login`):** Tela de autenticação.
* **RegisterPage (`/cadastro`):** Tela de registro de conta.
* **RecuperarSenhaPage (`/recuperar-senha`):** Fluxo de recuperação de senha.
* **About (`/sobre`):** Página institucional de detalhes do projeto.
* **DashboardPage (`/dashboard`):** Painel principal autenticado.
* **TasksPage (`/tasks`):** Central de gerenciamento de tarefas.
* **AnalyticsPage (`/analytics`):** Gráficos e métricas de desempenho.
* **NotFoundPage (`*`):** Tela de erro 404.

---

## 5. Listagem Completa de Componentes (`src/components/`)
Abaixo encontram-se todos os componentes desenvolvidos e utilizados na arquitetura da aplicação:

* **`AuthenticatedLayout.jsx`**: Layout estrutural aplicado às rotas privadas, contendo a barra lateral (`Sidebar`) e a área principal de conteúdo.
* **`Badge.jsx`**: Componente de etiqueta visual genérica para marcações e status.
* **`Button.jsx`**: Botão reutilizável com variantes (`primary`, `secondary`, `ghost`, `danger`) e tamanhos customizados.
* **`Card.jsx`**: Componente base em estilo de cartão para agrupamento de conteúdos e formulários.
* **`EmptyState.jsx`**: Exibição de estado vazio com ícone, título, descrição opcional e botão de ação contextual.
* **`Header.jsx`**: Cabeçalho de navegação utilizado nas páginas públicas.
* **`Input.jsx`**: Campo de entrada de texto reutilizável encapsulado com suporte a rótulos e mensagens de erro (via `forwardRef`).
* **`LandingBenefits.jsx`**: Seção da página inicial destacando os benefícios do aplicativo.
* **`LandingCTA.jsx`**: Seção de chamada para ação (*Call to Action*) na página inicial.
* **`LandingFeatures.jsx`**: Seção que apresenta os recursos detalhados da aplicação.
* **`LandingFooter.jsx`**: Rodapé institucional da página inicial.
* **`LandingHero.jsx`**: Bloco principal de destaque (*Hero Section*) da landing page.
* **`LoginForm.jsx`**: Formulário de autenticação de usuários com validação de esquemas via Zod e React Hook Form.
* **`Modal.jsx`**: Janela flutuante (*Dialog*) acessível baseada em Portal do React com suporte a fechamento por tecla `Escape` e clique no overlay.
* **`PageStateBoundary.jsx`**: Componente wrapper para gerenciamento de estados de carregamento, erros de requisição e estados vazios.
* **`PriorityBadge.jsx`**: Badge especializado que mapeia o nível de prioridade da tarefa (`baixa`, `media`, `alta`, `urgente`) para uma cor/tom correspondente.
* **`PublicLayout.jsx`**: Layout estrutural utilizado para as rotas públicas (Landing page, Login, Cadastro, Recuperação de senha e Sobre).
* **`RecuperarSenhaForm.jsx`**: Formulário para envio de instruções de recuperação de senha.
* **`RegisterForm.jsx`**: Formulário de cadastro de novos usuários com verificação de campos e abertura de termos de uso.
* **`RouteErrorBoundary.jsx`**: Componente de tratamento global de erros para rotas inacessíveis ou falhas de carregamento.
* **`Select.jsx`**: Campo de seleção suspenso (*select*) customizado com suporte a rótulos e erros.
* **`SideBar.jsx`**: Menu de navegação lateral para usuários autenticados (com suporte responsivo a barra inferior em dispositivos móveis).
* **`StatCard.jsx`**: Cartão estatístico utilizado no dashboard e analytics para exibir métricas com ícones e destaque por tom.
* **`TaskCard.jsx`**: Cartão representativo de uma tarefa individual, permitindo alternar conclusão, editar ou excluir.
* **`TaskFilters.jsx`**: Barra de ferramentas de filtragem por status, prioridade, ordenação e campo de busca textual.
* **`TaskForm.jsx`**: Formulário para criação e edição de tarefas integrado com validação Zod.
* **`TaskList.jsx`**: Componente responsável por renderizar a lista de tarefas ou exibir um estado vazio correspondente.
* **`TermosDeUsoModal.jsx`**: Modal exibindo os termos de uso educacionais do projeto.

---

## 6. Estrutura do Projeto
```text
src/
├── assets/              # Recursos gráficos estáticos (hero.png, svgs)
├── components/          # Componentes reutilizáveis listados na seção 5
├── context/             # Gerenciamento de estado global e sessão (AuthContext, authStorage)
├── hooks/               # Custom hooks (useTasks, useAsync, useCriarTask, etc.)
├── pages/               # Componentes de páginas da aplicação
├── routes/              # Configuração de rotas e guardas de autenticação (RequireAuth)
├── services/            # Camada de serviços e persistência local (taskService, usuarioService)
├── styles/              # Design tokens globais e CSS Modules segregados por componente/página
└── utils/               # Funções utilitárias (formatação de datas e manipulação de tarefas)
CSS


:root {
  /* Cores de fundo e superfície */
  --background: #FFFAFE;
  --surface: #FFFFFF;
  --surface-raised: #FFFFFF;

  /* Textos e contrastes */
  --on-surface: #6C4053;
  --on-surface-muted: #885670;
  --outline: #E4D5DF;

  /* Cores da marca */
  --primary: #6C4053;
  --primary-dark: #573243;
  --secondary: #CEA7C2;
  --secondary-dark: #885670;

  /* Cores de destaque e estados */
  --accent: #CEA7C2;
  --success: #6F987D;
  --warning: #C79A5B;
  --danger: #B85C6B;

  /* Cores de texto */
  --text-heading: var(--on-surface);
  --text-body: var(--on-surface);
  --text-muted: var(--on-surface-muted);
  --text-inverse: var(--surface-raised);
  --text-link: var(--primary-dark);
  --text-link-hover: var(--primary);

  /* Superfícies */
  --surface-page: var(--background);
  --surface-card: var(--surface);
  --surface-sunken: var(--background);

  /* Bordas */
  --border-subtle: var(--outline);
  --border-default: var(--outline);

  /* Acentos */
  --accent-primary: var(--primary);
  --accent-primary-hover: var(--primary-dark);
  --accent-secondary: var(--secondary);
  --accent-secondary-hover: var(--secondary-dark);

  /* Acessibilidade */
  --focus-ring: var(--primary);
}
5. Regras de Utilização
Cor Principal (#6C4053): Botões principais, títulos, links, logo, textos de destaque e navegação.

Cor Principal Escura (#573243): Estado hover, ativo, elementos pressionados e contrastes mais fortes.

Cor Secundária (#CEA7C2): Ícones, badges, elementos decorativos, indicadores e destaques suaves.

Fundo (#FFFAFE): Fundo predominante da aplicação (aparência clara, delicada e acolhedora).

Surface (#FFFFFF): Cards, formulários, campos de entrada, painéis e elementos elevados.

Texto Principal (#6C4053): Títulos e informações de maior destaque.

Texto Secundário (#885670): Descrições, legendas e textos auxiliares.

Outline (#E4D5DF): Separação visual sem sobrecarregar a interface.

6. Aplicação da Paleta no Protótipo
Elemento	Cor / Valor
Fundo da página	#FFFAFE
Cards	#FFFFFF
Logo	#6C4053 + #CEA7C2
Títulos e Textos	#6C4053
Textos secundários	#885670
Botão principal	#6C4053 (Hover: #573243)
Ícones	#CEA7C2
Bordas	#E4D5DF
Campos de formulário	#FFFFFF
Placeholder	#BFAFBA
Sucesso / Atenção / Erro	#6F987D / #C79A5B / #B85C6B

Essa combinação mantém o visual do protótipo com a identidade rosa, branco e vinho, deixando o StoryLine delicado sem perder contraste e personalidade.

7. Tipografia
Fontes utilizadas:

Montserrat

Open Sans

Codec Pro

Glacial Indifference

8. Breakpoints, Efeitos e Espaçamentos globais
CSS


:root {
    --breakpoint-tablet: 768px;
    --breakpoint-desktop: 1024px;

    --radius-clay-sm: 16px;
    --radius-clay-md: 24px;
    --radius-clay-lg: 32px;
    --radius-clay-full: 999px;

    --radius-sm: var(--radius-clay-sm);
    --radius-md: var(--radius-clay-md);
    --radius-lg: var(--radius-clay-lg);
    --radius-pill: var(--radius-clay-full);

    --shadow-clay-sm: -4px -4px -8px rgba(255,255,255, 0.7), 4px 4px 8px rgba(174,141,112, 0.25);
    --shadow-clay-md: -8px -8px -16px rgba(255,255,255, 0.7), 8px 8px 16px rgba(174,141,112, 0.25);
    --shadow-clay-lg: -12px -12px -32px rgba(255,255,255, 0.7), 12px 12px 32px rgba(174,141,112, 0.25);

    --shadow-sm: var(--shadow-clay-sm);
    --shadow-md: var(--shadow-clay-md);
    --shadow-lg: var(--shadow-clay-lg);

    --ease-standard: cubic-bezier(0.4,0,0.2,1);
    --ease-out: cubic-bezier(0,0,0.2,1);
    --duration-fast: 150ms;
    --duration-base: 200ms;
    --duration-slow: 300ms;

    --space-1: 4px;
    --space-2: 8px;
    --space-3: 12px;
    --space-4: 16px;
    --space-5: 20px;
    --space-6: 24px;
    --space-7: 28px;
    --space-8: 32px;
    --space-10: 40px;
    --space-12: 48px;
    --space-16: 64px;
    --space-20: 80px;
    --container-max: 1200px;
    --container-narrow: 600px;
}

* {
    box-sizing: border-box;
    scrollbar-width: thin;
    scrollbar-color: var(--on-surface-muted) transparent;
}

body {
    background: var(--surface-page);
    color: var(--text-link);
    font-family: var(--font-body);
    margin: 0;
}

a {
    color: var(--text-link-hover);
    text-decoration: none;
    font-weight: var(--weight-semibold);
}

a:hover {
    color: var(--text-link-hover);
}

*::-webkit-scrollbar {
    width: var(--space-2);
    height: var(--space-2);
}

*::-webkit-scrollbar-track {
    background: var(--on-surface-muted);
    border-radius: var(--radius-pill);
}

*::-webkit-scrollbar-thumb:hover {
    background: var(--on-surface);
}#   s t o r y l i n e - f r o n t e n d  
 