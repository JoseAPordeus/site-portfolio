# José Alisson Araújo — Portfólio

Novo site de portfólio profissional, em React 18 + Vite, para substituir o
site antigo do repositório `JoseAPordeus/site-portfolio`.

## Conteúdo

Site de página única, em pt-BR, com as seções:

- Hero — nome, headline, localização, disponibilidade e CTAs (Contato,
  LinkedIn, GitHub)
- Sobre — trajetória e atuação na Omnilink
- Experiência — os dois cargos na Omnilink (Desenvolvedor Back-End Pleno,
  nov. 2025 – presente; Analista de Sistema Jr, out. 2024 – nov. 2025)
- Formação — Bacharelado em Ciência da Computação, UFCG, mar. 2019 –
  nov. 2026
- Habilidades — stack agrupada por área
- Projetos — Finanças da Casa, Veredalume Editorial, Radar Comunitário e
  Plataforma de Pedidos de Restaurante em Tempo Real, com links para o
  GitHub onde disponíveis
- Contato — LinkedIn, GitHub, e-mail e WhatsApp

Todo o conteúdo vem do perfil verificado do LinkedIn
(https://www.linkedin.com/in/jose-alisson-araujo). Nenhuma experiência,
empresa, data ou habilidade foi inventada. O conteúdo antigo com
placeholders (Empresa X, Empresa Y, apenas Sistema de Matrículas) foi
removido.

## Como rodar

```bash
cd frontend
npm install
npm run dev
```

## Build de produção

```bash
cd frontend
npm install
npm run build
npm run preview
```

O build gera a pasta `frontend/dist/`.

## Estrutura

```
.
├── README.md
└── frontend/
    ├── index.html          # lang="pt-BR", título do portfólio
    ├── package.json        # React 18 + Vite (mesma stack do site antigo)
    ├── vite.config.js
    ├── eslint.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx         # todas as seções do portfólio
        ├── index.css       # base, variáveis e tipografia
        └── data/
            └── portfolio.js  # dados verificados do LinkedIn
```
