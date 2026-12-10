export type Language = "pt" | "en";

export interface SocialLink {
  name: string;
  handle: string;
  url: string;
  platform: "github" | "x" | "linkedin" | "medium" | "email";
}

export interface ClientBrand {
  id: "uber" | "google" | "boticario" | "bradesco" | "mitsui";
  name: string;
  featured: boolean;
}

export interface ExperienceSubRole {
  team: { pt: string; en: string };
  period: { pt: string; en: string };
  bullets: { pt: string[]; en: string[] };
}

export interface ExperienceItem {
  company: string;
  companyUrl: string;
  role: { pt: string; en: string };
  period: { pt: string; en: string };
  summary?: { pt: string; en: string };
  subRoles?: ExperienceSubRole[];
  stack?: string[];
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  name: string;
  slug: string;
  description: { pt: string; en: string };
  repoUrl: string;
  liveUrl?: string;
  category: { pt: string; en: string };
  badge?: { pt: string; en: string };
  links?: ProjectLink[];
}

export interface TalkAndMediaItem {
  id: string;
  type: "talk" | "podcast" | "slides";
  title: string;
  event: string;
  date: string;
  primaryUrl: string;
  secondaryUrl?: string;
  secondaryLabel?: { pt: string; en: string };
}

const currentRole = "Principal Software Engineer";

export const PROFILE = {
  name: "Gustavo Miranda",
  shortName: "Gustavo Miranda",
  handle: "@gstvribs",
  avatar: "https://avatars.githubusercontent.com/u/7907966?v=4",
  location: "São Paulo, Brasil",
  email: "gu_ribeiro@live.com",
  role: {
    pt: `${currentRole} @ CI&T`,
    en: `${currentRole} @ CI&T`,
  },
  previousBadge: "ex-Uber",
  bio: {
    pt: [
      "Na Uber, trabalhei no backend de Trip Experience e Rider Growth, com foco na experiência da viagem e na primeira corrida de novos passageiros. Meu último time foi Rider Growth E2R & 3P Experiences, com trabalho em web, na conversão do Uber Eats para corridas e em plataformas parceiras como iFood e Grab.",
      "Entreguei projetos relevantes para Google, Grupo Boticário, Bradesco e Mitsui, lidero times técnicos na CI&T, já liderei no Google e atuei como especialista em Design Systems e monorepos.",
    ],
    en: [
      "At Uber, I worked on the backend for Trip Experience and Rider Growth, improving the trip experience and helping new riders take their first trip. My last team was Rider Growth E2R & 3P Experiences, where I worked on web, Eats-to-Rides conversion, and partner platforms such as iFood and Grab.",
      "I delivered relevant projects for Google, Grupo Boticário, Bradesco, and Mitsui. I lead technical teams at CI&T, have led teams at Google, and specialized in design systems and monorepos.",
    ],
  },
  clients: [
    { id: "uber", name: "Uber", featured: true },
    { id: "google", name: "Google", featured: true },
    { id: "boticario", name: "Grupo Boticário", featured: false },
    { id: "bradesco", name: "Bradesco", featured: false },
    { id: "mitsui", name: "Mitsui & Co.", featured: false },
  ] as ClientBrand[],
  socials: [
    {
      name: "GitHub",
      handle: "@gstvribs",
      url: "https://github.com/gstvribs",
      platform: "github",
    },
    {
      name: "X",
      handle: "@gstvribs",
      url: "https://x.com/gstvribs",
      platform: "x",
    },
    {
      name: "LinkedIn",
      handle: "in/gustavo-ribeiro-miranda",
      url: "https://www.linkedin.com/in/gustavo-ribeiro-miranda/",
      platform: "linkedin",
    },
    {
      name: "Medium",
      handle: "@gstvribs",
      url: "https://medium.com/@gstvribs",
      platform: "medium",
    },
  ] as SocialLink[],
  experiences: [
    {
      company: "CI&T",
      companyUrl: "https://ciandt.com",
      role: {
        pt: `${currentRole} · Remoto`,
        en: `${currentRole} · Remote`,
      },
      period: {
        pt: "Nov 2026 – Atual",
        en: "Nov 2026 – Present",
      },
    },
    {
      company: "Uber",
      companyUrl: "https://www.uber.com",
      role: {
        pt: "Software Engineer · São Paulo",
        en: "Software Engineer · São Paulo",
      },
      period: {
        pt: "Mar 2025 – Nov 2026",
        en: "Mar 2025 – Nov 2026",
      },
      summary: {
        pt: "Liderança de features ponta a ponta (design doc, backend, experimentação A/B e observabilidade), ferramentas de dados/dashboards-as-code e automações com IA.",
        en: "End-to-end feature ownership (design doc, backend, A/B experimentation, and metrics), dashboards-as-code tooling, and AI workflow automation.",
      },
      subRoles: [
        {
          team: {
            pt: "Rider Growth · E2R & 3P Experiences",
            en: "Rider Growth · E2R & 3P Experiences",
          },
          period: {
            pt: "Último time na Uber",
            en: "Last team at Uber",
          },
          bullets: {
            pt: [
              "Trabalhou em experiências de corrida na web, na conversão de usuários do Uber Eats para corridas (Eats to Rides) e em plataformas parceiras, como Uber no iFood e Grab.",
            ],
            en: [
              "Worked on rides experiences on the web, Eats to Rides conversion, and rides on partner platforms such as iFood and Grab.",
            ],
          },
        },
        {
          team: {
            pt: "Rider Growth Americas · Rider Activation",
            en: "Rider Growth Americas · Rider Activation",
          },
          period: {
            pt: "Início em jan 2026",
            en: "Started Jan 2026",
          },
          bullets: {
            pt: [
              "Um dos primeiros engenheiros a rodar experimentos guiados por IA, construindo o ferramental completo (prompts, decks de análise automatizados, dashboards-as-code de 30+ métricas e AI skills para os reviews semanais de liderança).",
            ],
            en: [
              "One of the first engineers to run AI-driven experiments, building the tooling for prompts, auto-generated readout decks, dashboards-as-code covering 30+ rider metrics, and team AI skills used in weekly leadership growth reviews.",
            ],
          },
        },
        {
          team: {
            pt: "Trip Experience",
            en: "Trip Experience",
          },
          period: {
            pt: "Mar 2025 – Jan 2026",
            en: "Mar 2025 – Jan 2026",
          },
          bullets: {
            pt: [
              "Projetou e lançou globalmente a plataforma que alerta passageiros quando o motorista está atrasado ou sem progresso (~5M de alertas/dia), com Kafka em um pico de 400 mil QPS e Apache Flink, reduzindo cancelamentos em 0,38% e adicionando ~$200M/ano em Gross Bookings (+0,22% Mobility GB).",
              "Fez parte de um time que conduzia reviews de múltiplos times e criou ferramentas de apoio para esses reviews.",
            ],
            en: [
              "Designed and launched globally a platform that alerts riders when their driver is running late or not making progress (~5M alerts/day), using Kafka at a peak of 400k QPS and Apache Flink, cutting cancellations by 0.38% and adding ~$200M/year in gross bookings (+0.22% Mobility GB).",
              "Was part of a team that ran reviews across multiple teams and built the support tools for those reviews.",
            ],
          },
        },
      ],
      stack: [
        "Go",
        "Java",
        "Python",
        "Kafka",
        "Flink",
        "Spark",
        "Presto",
        "A/B Testing",
        "Claude Code",
      ],
    },
    {
      company: "CI&T",
      companyUrl: "https://ciandt.com",
      role: {
        pt: "Software Engineer / Tech Lead",
        en: "Software Engineer / Tech Lead",
      },
      period: {
        pt: "Anterior",
        en: "Previous",
      },
      summary: {
        pt: "Liderou um time de 5+ engenheiros construindo sistemas para o Google (Trust & Safety e Google Cloud Marketing), além de projetos para Grupo Boticário, Bradesco e Mitsui.",
        en: "Led a team of 5+ engineers building systems for Google (Trust & Safety and Google Cloud Marketing), alongside projects for Grupo Boticário, Bradesco, and Mitsui.",
      },
      subRoles: [
        {
          team: {
            pt: "Google · Trust & Safety e Google Cloud Marketing",
            en: "Google · Trust & Safety & Google Cloud Marketing",
          },
          period: {
            pt: "Tech Lead & Platform Strategy",
            en: "Tech Lead & Platform Strategy",
          },
          bullets: {
            pt: [
              "Construiu o Design System de Trust & Safety usado internamente por múltiplos times do Google e criou a estratégia de plataforma de curto e longo prazo para unificar as ferramentas internas de revisão.",
              "Projetou e implementou o rollout de atualizações de políticas de plataforma em 10 produtos externos do Google (incluindo Ads, Workspace e YouTube), transformando soluções pontuais em plataformas compartilhadas.",
              "Colaboração direta com a liderança de T&S do Google — incluindo participação em hackathon em Nova York para definir a visão de longo prazo de plataformização.",
              "Estruturou o time (contratação, promoções, onboarding no padrão de engenharia do Google), gerenciando roadmap, entregas e evolução de carreira de cada engenheiro.",
            ],
            en: [
              "Built the Trust & Safety design system used internally by multiple Google teams and created the short- and long-term platform strategy to unify Google's internal review tools into one solution.",
              "Designed and implemented how platform policy updates roll out across 10 of Google's external-facing tools (including Ads, Workspace, and YouTube), turning one-off solutions into shared platforms.",
              "Close collaboration with Google T&S Leadership, taking part in a Google hackathon in New York that set the short- and long-term vision for Trust & Safety platformization.",
              "Built and led the team: hired, promoted, set up Google-grade engineering onboarding, and managed roadmap, delivery schedule, and career growth.",
            ],
          },
        },
      ],
      stack: [
        "Google Internal Tooling",
        "Platform Strategy",
        "TypeScript",
        "React",
        "Angular",
        "Design Systems",
        "Tech Leadership",
      ],
    },
  ] as ExperienceItem[],
  projects: [
    {
      name: "SOPH — Sabedoria para Empreender",
      slug: "soph-sabedoria-para-empreender",
      description: {
        pt: "Iniciativa de empreendedorismo com foco em retorno não-financeiro e impacto real: conteúdos práticos de IA para empreendedores (como o episódio 'A Revolução da IA'), episódios do SOPH Cast no YouTube e Spotify, cursos, eventos presenciais e networking.",
        en: "Entrepreneurship initiative focused on non-financial returns and community impact: practical content on AI for entrepreneurs, SOPH Cast podcast episodes on YouTube and Spotify, courses, live events, and networking.",
      },
      repoUrl: "https://soph-site.lovable.app/",
      liveUrl: "https://soph-site.lovable.app/",
      category: {
        pt: "Empreendedorismo · Retorno Não-Financeiro · IA para Empreendedores · Podcasts",
        en: "Entrepreneurship · Non-Financial Returns · AI for Entrepreneurs · Podcasts",
      },
      badge: {
        pt: "Comunidade & Empreendedorismo",
        en: "Community & Entrepreneurship",
      },
      links: [
        { label: "Site", url: "https://soph-site.lovable.app/" },
        {
          label: "Instagram (@soph.empreender)",
          url: "https://www.instagram.com/soph.empreender",
        },
        {
          label: "YouTube (@sophpodcast)",
          url: "https://youtube.com/@sophpodcast",
        },
        {
          label: "Spotify (SOPH Cast)",
          url: "https://open.spotify.com/show/1dc6scXmA2a8s6qDHMf7Dt",
        },
        {
          label: "TikTok",
          url: "https://www.tiktok.com/@sophpodcast",
        },
      ],
    },
    {
      name: "monorepo-react-component-library",
      slug: "monorepo-react-component-library",
      description: {
        pt: "PoC de monorepo para bibliotecas React com Lerna, Storybook e Conventional Commits.",
        en: "Monorepo PoC for React libraries using Lerna, Storybook, and Conventional Commits.",
      },
      repoUrl: "https://github.com/gstvribs/monorepo-react-component-library",
      liveUrl: "https://thedesignsystem.gustavoribeiro.dev/",
      category: { pt: "React · Monorepo", en: "React · Monorepo" },
    },
    {
      name: "monorepo-angular-component-library",
      slug: "monorepo-angular-component-library",
      description: {
        pt: "Estrutura monorepo para pacotes e tokens em Angular.",
        en: "Monorepo structure for Angular packages and tokens.",
      },
      repoUrl: "https://github.com/gstvribs/monorepo-angular-component-library",
      liveUrl: "https://thedesignsystem.gustavoribeiro.dev/",
      category: { pt: "Angular · SCSS", en: "Angular · SCSS" },
    },
  ] as ProjectItem[],
  talksAndMedia: [
    {
      id: "realtalk-js-ep88",
      type: "podcast",
      title: "Refactoring to React Hooks — Real Talk JS (Web Rush #88)",
      event: "Podcast c/ John Papa, Ward Bell, Dan Wahlin & Craig Shoemaker",
      date: "2020",
      primaryUrl: "https://open.spotify.com/episode/2yplPmiiJ1x8YCJDj9hsT6",
      secondaryUrl:
        "https://dev.to/web_rush/episode-88-refactoring-to-react-hooks-with-gustavo-miranda",
      secondaryLabel: { pt: "Show Notes", en: "Show Notes" },
    },
    {
      id: "reactconf-br-2020",
      type: "talk",
      title: "Monorepo + Design Systems = ❤",
      event: "ReactConf BR 2020",
      date: "2020",
      primaryUrl: "https://www.youtube.com/watch?v=xo57BjNlcxI",
    },
    {
      id: "tdc-future-design-systems",
      type: "talk",
      title: "Eficiência e produtividade para equipes de produtos",
      event: "TDC Future (The Developer's Conference)",
      date: "2020",
      primaryUrl: "https://promo.thedevconf.com/future-ciandt",
    },
  ] as TalkAndMediaItem[],
};
