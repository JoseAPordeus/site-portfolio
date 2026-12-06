// Dados do portfólio — fonte única e verificada: perfil do LinkedIn de
// José Alisson Araújo (linkedin.com/in/jose-alisson-araujo).
// Não adicionar experiências, empresas, datas ou habilidades sem fonte.

export const profile = {
  name: 'José Alisson Araújo',
  headline:
    'Desenvolvedor Java Pleno | Spring Boot · Microsserviços · AWS · Mensageria (SQS/Kafka) | Integrações financeiras: faturamento, cobrança e Serasa',
  location: 'Campina Grande, Paraíba, Brasil',
  availability: 'Buscando emprego · Apenas recrutadores',
  workModes: ['Presencial', 'Híbrido', 'Remoto'],
  currentRole: 'Desenvolvedor Back-End Pleno na Omnilink',
  linkedin: 'https://www.linkedin.com/in/jose-alisson-araujo',
  github: 'https://github.com/JoseAPordeus',
  email: 'josealissonprogramador@gmail.com',
  phone: '(83) 98744-7464',
  whatsapp: 'https://wa.me/5583987447464',
}

export const about = [
  'Desenvolvedor backend Java na Omnilink, empresa de telemática e rastreamento veicular. Mais de 1.500 commits em 5 sistemas em produção: API principal da plataforma, serviço de rotas, serviço de integrações, painel administrativo e worker de rotas.',
  'Criou projetos do zero, como o serviço de faturamento. Atua em domínios financeiros críticos: integração com Serasa (inclusão e remoção de dívidas, baixa de parcelas, quitação e quebra de acordo), faturamento e ERP (geração assíncrona de demonstrativos em lote com upload multipart para AWS S3) e régua de cobrança (novo motor de campanhas em paralelo, disparos por e-mail e WhatsApp, fila AWS SQS).',
  'Em segurança, trabalha com Keycloak, criptografia AES-GCM, permissões e auditoria. Também atua em otimização de performance e resolução de problemas em produção.',
  'Usa IA no dia a dia: criou skills e agentes com Claude Code que automatizam o fluxo do card do Jira — abrir PR, gerar descrição, revisar e testar.',
]

export const stats = [
  { value: '1.500+', label: 'commits em produção' },
  { value: '5', label: 'sistemas em produção' },
  { value: '2', label: 'cargos na Omnilink' },
  { value: '4', label: 'projetos em destaque' },
]

export const experience = [
  {
    role: 'Desenvolvedor Back-End Pleno',
    company: 'Omnilink',
    type: 'Tempo integral',
    location: 'Campina Grande, Paraíba, Brasil · Híbrido',
    period: 'nov. 2025 – presente',
    highlights: [
      'API principal da plataforma (Java, Spring Boot, sistema crítico).',
      'Criação do serviço de faturamento do zero.',
      'Evolução da integração com Serasa (inclusão e remoção de dívidas, baixa, quitação e quebra de acordo).',
      'Novo motor da régua de cobrança, com campanhas em paralelo, disparos por e-mail e WhatsApp e fila AWS SQS.',
      'Upload multipart para AWS S3 para demonstrativos financeiros em lote.',
      'Segurança (Keycloak, AES-GCM, permissões e auditoria) e otimização de performance.',
      'IA e Claude Code para automatizar o fluxo do card do Jira.',
      'Mentoria e onboarding de novos membros, documentação e roteiros de QA.',
    ],
  },
  {
    role: 'Analista de Sistema Jr',
    company: 'Omnilink',
    type: 'Tempo integral',
    location: 'Campina Grande, Paraíba, Brasil · Híbrido',
    period: 'out. 2024 – nov. 2025',
    highlights: [
      'Atuação em 5 sistemas em produção: API principal, serviço de rotas, de integrações, painel administrativo e worker de rotas.',
      'Criou o serviço de rotas do zero: API com geolocalização para consultar pontos próximos e filtrar por raio.',
      'Manutenção, correção de erros e timeouts em produção.',
    ],
  },
]

export const education = [
  {
    institution: 'Universidade Federal de Campina Grande (UFCG)',
    degree: 'Bacharelado, Ciência da Computação',
    period: 'mar. 2019 – nov. 2026',
  },
]

export const skillGroups = [
  {
    title: 'Backend',
    skills: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'Microsserviços',
      'API REST',
      'Hibernate',
      'JPA',
      'Programação orientada a objetos',
    ],
  },
  {
    title: 'Mensageria e nuvem',
    skills: ['Apache Kafka', 'Amazon SQS', 'AWS', 'Docker', 'Redis'],
  },
  {
    title: 'Banco de dados',
    skills: ['PostgreSQL', 'MySQL', 'Microsoft SQL Server'],
  },
  {
    title: 'Testes, segurança e ferramentas',
    skills: ['JUnit', 'Mockito', 'Keycloak', 'Git'],
  },
  {
    title: 'Frontend e outras linguagens',
    skills: ['React', 'TypeScript', 'Node.js', 'Python', 'C#'],
  },
]

export const projects = [
  {
    title: 'Finanças da Casa',
    period: 'nov. 2026 – presente',
    description:
      'Gestão financeira doméstica com contas isoladas por usuário, relatórios em PDF e testes automatizados. Deploy com Docker no Coolify, HTTPS via proxy.',
    tech: ['Node.js', 'Express', 'React', 'Docker', 'Coolify'],
    codeUrl: null,
  },
  {
    title: 'Veredalume Editorial',
    period: 'nov. 2026 – presente',
    description:
      'Escritório editorial com 6 agentes de IA. Fila persistente com prioridades e dependências, checkpoints, limite de execuções simultâneas, eventos em tempo real por WebSocket (STOMP) e servidor MCP próprio.',
    tech: [
      'Java 21',
      'Spring Boot',
      'PostgreSQL (Flyway)',
      'Redis',
      'React',
      'TypeScript',
      'Phaser',
      'Node.js',
      'Docker Compose',
    ],
    codeUrl: null,
  },
  {
    title: 'Radar Comunitário',
    period: 'jul. 2026 – presente',
    description:
      'Monorepo com front em React 19 + Vite, API em Express e agente de atendimento por WhatsApp. Funciona offline com SQLite ou com Supabase (RLS).',
    tech: [
      'TypeScript',
      'Node.js',
      'Express',
      'React',
      'SQLite',
      'Supabase',
      'Docker Compose',
    ],
    codeUrl: 'https://github.com/JoseAPordeus/radar-comunitario',
  },
  {
    title: 'Plataforma de Pedidos de Restaurante em Tempo Real',
    period: 'set. 2025 – presente',
    description:
      'Microsserviços Spring Boot que trocam eventos de pedido, cozinha e entrega por tópicos Kafka, com consumidores idempotentes, retentativas e dead-letter topic. Painéis em Angular e React.',
    tech: ['Java', 'Spring Boot', 'Apache Kafka', 'Angular', 'React', 'Docker'],
    codeUrl: 'https://github.com/JoseAPordeus/restaurant-orders',
  },
]

export const contacts = [
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/jose-alisson-araujo',
    href: 'https://www.linkedin.com/in/jose-alisson-araujo',
  },
  {
    label: 'GitHub',
    value: 'github.com/JoseAPordeus',
    href: 'https://github.com/JoseAPordeus',
  },
  {
    label: 'E-mail',
    value: 'josealissonprogramador@gmail.com',
    href: 'mailto:josealissonprogramador@gmail.com',
  },
  {
    label: 'WhatsApp / Telefone',
    value: '(83) 98744-7464',
    href: 'https://wa.me/5583987447464',
  },
]
