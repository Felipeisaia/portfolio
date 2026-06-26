import type { PortfolioData } from "../components/PortfolioPage";

const data: PortfolioData = {
  profile: {
    wordmark: "Felipe",
    wordmarkSuffix: ".dev",
    nameDisplay: "Felipe Isaia",
    role: "Desenvolvedor Full Stack",
    location: "Santa Maria · BR",
    availability: "Disponível p/ projetos",
    eyebrow: "👋 Olá, eu sou Felipe Isaia",
    headlineLine1: "Transformando ideias em",
    headlineGradient: "soluções digitais.",
    bio: "Acadêmico do **5º semestre de Sistemas de Informação na UFN**. Desenvolvedor Full Stack focado em criar experiências modernas e performáticas usando **React, Vue e Node.js**.",
    ctaLabel: "Vamos conversar",
    ctaHref: "#contact",
    email: "felipeisaia6@gmail.com",
    socials: [
      { slug: "github",   href: "https://github.com/Felipeisaia" },
      { slug: "linkedin", href: "https://www.linkedin.com/in/felipeisaia/" },
    ],
    footerSocials: [
      { slug: "github",    href: "https://github.com/Felipeisaia" },
      { slug: "linkedin",  href: "https://www.linkedin.com/in/felipeisaia/" },
      { slug: "instagram", href: "https://www.instagram.com/felipeisaia1/" },
    ],
    contactTitle: "Vamos trabalhar juntos?",
    contactText:
      "Estou sempre aberto a novas oportunidades e desafios. Se você tem uma proposta ou quer apenas trocar uma ideia, minha caixa de entrada está aberta.",
    contactCta: "Mandar um e-mail 👋",
    footerNote: "Desenvolvido com Next.js e Tailwind.",
  },

  skillsTitle: "Stack Tecnológico",
  skills: [
    { name: "JavaScript", slug: "javascript", color: "f7df1e" },
    { name: "TypeScript", slug: "typescript", color: "3178c6" },
    { name: "React",      slug: "react",      color: "22d3ee" },
    { name: "Next.js",    slug: "nextdotjs",  color: "15140F" },
    { name: "Vue.js",     slug: "vuedotjs",   color: "42b883" },
    { name: "Node.js",    slug: "nodedotjs",  color: "539e43" },
    { name: "Prisma",     slug: "prisma",     color: "15140F" },
    { name: "Postgres",   slug: "postgresql", color: "4169e1" },
    { name: "AWS",        slug: "amazonwebservices", color: "fb923c" },
    { name: "Git",        slug: "git",        color: "f05032" },
  ],

  projectsTitle: "Projetos em Destaque",
  projectsSubtitle: "Passe o mouse para visualizar →",
  projects: [
    {
      title: "AlceFamily",
      tech: "Vue.js • Node.js • Prisma",
      description:
        "SaaS completo para criação de páginas comemorativas. Sistema de gestão de usuários e geração dinâmica de QR Codes.",
      image: "/projects/alcefamily.png",
      siteLink: "https://alcefamily.shop/",
      repoLink: "https://github.com/Felipeisaia/NatalFamilia-main",
    },
    {
      title: "Gestão de Acervo",
      tech: "Java 21 • SQL Server • JavaFX",
      description:
        "Sistema Desktop com arquitetura MVC e DAO. Transações ACID, auditoria via Triggers e controle de acesso.",
      image: "/projects/museu.png",
      siteLink: "https://www.youtube.com/watch?v=h1TVhw8w6M8",
      repoLink: "https://github.com/Felipeisaia/SistemaDeGerenciamentoDeAcervo_MuseuTrezeDeMaio",
    },
    {
      title: "Portfólio Pessoal",
      tech: "React • Next.js • Tailwind",
      description:
        "Este site! Animações fluidas, performance e design responsivo moderno.",
      image: "/projects/portfolio.png",
      siteLink: "https://portfolio-henna-beta-69.vercel.app/",
      repoLink: "https://github.com/Felipeisaia/portfolio",
    },
    {
      title: "MyMoney",
      tech: "React • Fastify • Prisma • TypeScript",
      description:
        "Aplicação Full Stack de gestão financeira com dashboards dinâmicos, integração com banco de dados relacional e dashboards visuais.",
      image: "/projects/mymoney.png",
      siteLink: "https://mymoney-api-delta.vercel.app/",
      repoLink: "https://github.com/Felipeisaia/mymoney-api",
    },
  ],

  extraSections: [
    {
      title: "Formação",
      navLabel: "Formação",
      items: [
        {
          title: "Sistemas de Informação — UFN",
          meta: "Em curso · 5º sem.",
          text: "Graduação focada em desenvolvimento de software, banco de dados e arquitetura de sistemas.",
        },
      ],
    },
  ],
};

export default data;
