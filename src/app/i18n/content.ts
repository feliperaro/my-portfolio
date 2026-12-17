export type Locale = "en" | "pt";

export type TimelineItem = {
  role: string;
  org: string;
  url?: string;
  location: string;
  mapsUrl?: string;
  period: string;
};

/*
  Work entries carry a description; education entries do not. Two types rather
  than one optional field, so that an English description added without its
  Portuguese counterpart fails the build -- which is the guarantee this file
  exists to provide.
*/
export type WorkItem = TimelineItem & {
  description: string;
};

/*
  A project says what the problem was, what my part was, what I built and decided,
  and what came of it. Qualitative first: a number appears only where it is the
  finding itself. Private client work names no client and links no repository --
  `kind` says so plainly instead.
*/
export type Project = {
  title: string;
  kind: string;
  role: string;
  problem: string;
  highlights: string[];
  outcome: string;
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
};

export type Dictionary = {
  nav: {
    about: string;
    skills: string;
    projects: string;
    experience: string;
    contact: string;
  };
  hero: {
    title: string;
    subtitle: string;
    pitch: string;
    viewWork: string;
    getInTouch: string;
    downloadCV: string;
  };
  about: {
    title: string;
    paragraphs: string[];
  };
  skills: {
    title: string;
    groups: { label: string; items: string[] }[];
  };
  projects: {
    title: string;
    note: string;
    viewLive: string;
    labels: { problem: string; built: string; outcome: string };
    items: Project[];
  };
  experience: {
    title: string;
    workLabel: string;
    educationLabel: string;
    work: WorkItem[];
    education: TimelineItem[];
  };
  contact: {
    title: string;
    text: string;
    cta: string;
  };
  footer: {
    built: string;
    rights: string;
  };
  feroq: {
    eyebrow: string;
    tagline: string;
    intro: string;
    ctaPrimary: string;
    ctaSecondary: string;
    servicesTitle: string;
    services: { title: string; description: string }[];
    approachTitle: string;
    approach: { title: string; description: string }[];
    aboutTitle: string;
    aboutParagraphs: string[];
    contactTitle: string;
    contactText: string;
    contactCta: string;
    backLink: string;
  };
};

export const GITHUB = "https://github.com/feliperaro";
export const LINKEDIN = "https://www.linkedin.com/in/feliperamosroque/";

/*
  Digits only, in full international form: country code, then area code, then
  the number -- no +, no spaces, no dashes. A Brazilian mobile therefore looks
  like "5511987654321". wa.me rejects anything else, silently, by opening a
  "phone number shared via url is invalid" page rather than a chat.

  Empty until the number is confirmed. SocialBtns drops any entry with a blank
  href, so leaving it empty ships nothing rather than shipping a dead link --
  which matters here, because a push to this branch deploys to production.
*/
export const WHATSAPP_NUMBER = "5511952690231";

export const WHATSAPP = WHATSAPP_NUMBER
  ? `https://wa.me/${WHATSAPP_NUMBER}`
  : "";

export const content: Record<Locale, Dictionary> = {
  en: {
    nav: {
      about: "About",
      skills: "Skills",
      projects: "Projects",
      experience: "Experience",
      contact: "Contact",
    },
    hero: {
      title: "AI & Automation Engineer",
      subtitle:
        "RPA & Cloud Solutions · Python & TypeScript Developer · Innovating Business Processes",
      pitch:
        "Creating AI agents, automations and software — multi-agent systems working with real customers for brands across healthcare, retail and real estate. Before that, RPA taught me what actually breaks in a business process.",
      viewWork: "View my work",
      getInTouch: "Get in touch",
      downloadCV: "Download CV",
    },
    about: {
      title: "About me",
      paragraphs: [
        "I'm an applied AI engineer who builds agents that survive contact with real users. I co-build and operate a multi-tenant AI agent platform serving 22 client brands in production — a hand-written LangGraph state machine with tool calling, hybrid retrieval, per-customer memory, guardrails and human handoff, traced end to end.",
        "Before moving into agent architecture I delivered 20+ production RPA automations, which is why I approach AI differently from most: I know what actually breaks in a business workflow, not just how to prompt around it. That work removed over 500 hours of manual processing per month across multiple business fronts and handles tens of thousands of records monthly.",
        "My stack is Python and TypeScript — LangGraph, FastAPI, PostgreSQL, MongoDB and Redis, Next.js and React, with CI/CD for delivery. I use Claude Code daily for development and code review, and treat reviewing and refining AI-generated code as part of the job rather than a shortcut around it. Portuguese native, English fluent, open to remote work with global teams.",
      ],
    },
    skills: {
      title: "Skills",
      groups: [
        { label: "AI & Agents", items: ["AI Agents", "LangGraph", "LangChain", "RAG", "Guardrails"] },
        // Evaluation and tracing are the half of agent work that job posts screen
        // on and portfolios forget. The last two groups are the people side: 12 of
        // 40 items, so the page reads 70% technical and 30% working style. Eight
        // groups also fill the 2-column grid evenly. Keep the ratio if items change,
        // and keep every soft item one that an experience entry can back up.
        { label: "Evaluation & Observability", items: ["Evals", "Langfuse", "LangSmith", "OpenTelemetry"] },
        { label: "Languages", items: ["Python", "TypeScript", "JavaScript", "Java"] },
        { label: "Backend & Web", items: ["FastAPI", "Node.js", "React", "Next.js", "REST APIs"] },
        { label: "Automation", items: ["RPA", "n8n", "Selenium", "OpenCV"] },
        { label: "Data & Cloud", items: ["Kubernetes", "Azure OpenAI", "PostgreSQL", "MongoDB", "Redis", "CI/CD"] },
        {
          label: "Working With People",
          items: ["Requirements Discovery", "Working with Process Owners", "Written Communication", "Technical Documentation", "Mentoring Developers", "Cross-Team Collaboration"],
        },
        {
          label: "Judgment & Ownership",
          items: ["End-to-End Ownership", "Trade-off Analysis", "Risk & Privacy Awareness", "Knowing When to Escalate", "Code Review", "Self-Directed Learning"],
        },
      ],
    },
    projects: {
      title: "Projects",
      note: "The two open-source projects are public and runnable. The two production ones are client work, so they describe what I built and decided rather than link to code.",
      viewLive: "View live →",
      labels: { problem: "The problem", built: "What I built and decided", outcome: "Outcome" },
      items: [
        {
          title: "support-agent",
          kind: "Open source",
          role: "Sole author",
          problem:
            "An agent demo only shows the happy path. What decides whether an agent can face customers is what it does when someone insists, when the retrieved document does not cover the question, or when the person asking cannot prove who they are.",
          highlights: [
            "Privileged actions are refused by the tool layer before identity is verified, so the rule holds even if the model is talked into trying.",
            "Hybrid retrieval, and output guardrails that block invented prices instead of hoping the prompt prevents them.",
            "An evaluation suite that scores behavior, not wording: which tool ran, in what order, and whether the answer is grounded in what was retrieved. It runs on a fresh clone with no API key.",
            "It reports \"unrecorded\" and \"failing\" as different facts, and the README names the cases that currently fail.",
          ],
          outcome:
            "A public, runnable record of how I judge whether an agent is ready for customers, including where this one is not.",
          stack: ["Python", "LangGraph", "Anthropic API", "GitHub Actions"],
          repoUrl: "https://github.com/feliperaro/support-agent",
        },
        {
          title: "support-router-lora",
          kind: "Open source · experiment",
          role: "Sole author",
          problem:
            "Could a small model, fine-tuned on a single 6 GB graphics card, take over the routing step from a large prompted model?",
          highlights: [
            "Built a labelled dataset (written with Claude, reviewed by me) with hard held-out cases, and a check that no test message is a paraphrase of a training one.",
            "Compared it against keyword rules, the untuned model and two prompted models, using the production routing prompt unchanged.",
            "Read the errors, not just the score: the model had learned keywords rather than the category boundaries, and it misrouted security reports.",
          ],
          outcome:
            "The answer was no for the hard cases: 96% on easy validation data but 74% on ambiguous messages, against 97% for the large model. I published the negative result with its limits, and the next step I would take.",
          stack: ["Python", "PyTorch", "LoRA", "Hugging Face"],
          repoUrl: "https://github.com/feliperaro/support-router-lora",
        },
        {
          title: "Multi-tenant AI agent platform",
          kind: "Production · BasicX Solutions",
          role: "Co-built with a colleague",
          problem:
            "Businesses wanted an assistant on WhatsApp that sounds like their brand, knows their catalogue and hands over to a person when it should, and every brand needed it configured differently.",
          highlights: [
            "The conversation is an explicit state machine rather than one prompt: classification, retrieval, tool use, a supervisor review and human handoff are separate states, with checkpointed memory.",
            "Rules that must be exact, such as age gating and crisis triggers, live in code and tests instead of the prompt.",
            "Each brand gets its own isolated service, knowledge base and validated, versioned configuration, so one client's change cannot touch another's.",
            "Traced end to end, with concurrency tests for the failures that only appear with several replicas running.",
          ],
          outcome:
            "Running in production for 22 brands across healthcare, retail, real estate and other sectors. Client work, so there is no public repository.",
          stack: ["LangGraph", "Python", "FastAPI", "Kubernetes"],
        },
        {
          title: "A copilot that knows when the data is not enough",
          kind: "Production · BasicX Solutions",
          role: "Built parts of it, alongside colleagues",
          problem:
            "When someone asks a data copilot a business question, they need to know whether to trust the number. A plausible figure from incomplete data is worse than no figure.",
          highlights: [
            "Answers come from certified metric definitions, and say how much of the requested period actually has data instead of quietly filling the gap.",
            "Tables that hold personal data are protected by policy: aggregate-only access, suppression of tiny groups, and detection of person-identifying columns.",
            "A new copilot version goes through an admin-only candidate channel on real data before anyone else sees it, backed by rehearsal scenarios run against the real model.",
          ],
          outcome:
            "A copilot that can say it does not have enough data for a question, and a release path that catches regressions before users do. Client work, so there is no public repository.",
          stack: ["JavaScript", "MCP", "Claude"],
        },
        {
          title: "Healthcare operations automation",
          kind: "Production · Fiibo",
          role: "Owned each automation end to end",
          problem:
            "A healthcare provider's back office ran on repetitive manual work across several business fronts, and much of it lived in systems with no API.",
          highlights: [
            "Took each of 20+ automations from watching how the work actually happens, including the exceptions, through to deployment and support.",
            "Drove web, desktop and image-based interfaces where nothing else would connect, in Python.",
            "Added monitoring dashboards so the people depending on an automation could see failures and throughput without asking me.",
          ],
          outcome:
            "Over 500 hours of manual processing a month removed, a lower-bound estimate of mine, plus a class of data-entry error that stopped happening.",
          stack: ["Python", "RPA", "Selenium", "OpenCV"],
        },
      ],
    },
    experience: {
      title: "Experience",
      workLabel: "Work",
      educationLabel: "Education",
      work: [
        // BasicX leads rather than FEROQ, even though FEROQ started earlier. It
        // is the current employed role, and it is what the CVs open with.
        {
          role: "AI Engineer",
          org: "BasicX Solutions",
          url: "https://basicx-solutions.vercel.app/",
          location: "São Paulo, SP, Brazil",
          mapsUrl: "https://maps.google.com/?q=São+Paulo,+SP,+Brazil",
          period: "Oct 2025 — Present",
          description:
            "Co-build and operate a multi-tenant conversational AI platform on WhatsApp, running as isolated Kubernetes services for 22 client brands. The core agent is a hand-written LangGraph state machine covering retrieval, tool use, guardrails, and human handoff, traced end to end in production.",
        },
        {
          role: "Founder & Principal Consultant",
          org: "FEROQ",
          // Internal: Timeline renders a same-tab link for a root-relative
          // href. Without this the consultancy page has no inbound link from
          // the portfolio at all, which is how it sat orphaned.
          url: "/feroq",
          location: "Worldwide",
          period: "2021 — Present",
          description:
            "Independent consultancy delivering AI agents, intelligent process automation, and full-stack applications to clients across healthcare, finance, and logistics. I own each engagement end to end — process discovery, architecture, development, cloud deployment, and support.",
        },
        {
          role: "Senior RPA Developer",
          org: "Fiibo",
          url: "https://fiibo.com.br",
          location: "Fortaleza, CE, Brazil",
          mapsUrl: "https://maps.google.com/?q=Fortaleza,+CE,+Brazil",
          period: "Apr 2024 — Sep 2025",
          description:
            "Delivered 20+ production automations for healthcare provider operations, owning each from current-state analysis through deployment and support. Redesigned manual back-office workflows across multiple business fronts, removing over 500 hours of manual processing per month.",
        },
        {
          role: "RPA Analyst Developer",
          org: "Cadmus IT Solutions",
          url: "https://cadmus.com.br",
          location: "São Paulo, SP, Brazil",
          mapsUrl: "https://maps.google.com/?q=São+Paulo,+SP,+Brazil",
          period: "Mar 2022 — Sep 2022",
          description:
            "Automated employee onboarding and offboarding end to end across HR, IT asset management, and finance, provisioning and revoking system access across internal platforms. Led the squad's Python RPA work and introduced its first engineering standards.",
        },
        {
          role: "Python Developer",
          org: "BPA Technologies",
          url: "https://bpatechnologies.com/",
          location: "São Paulo, SP, Brazil",
          mapsUrl: "https://maps.google.com/?q=São+Paulo,+SP,+Brazil",
          period: "Dec 2020 — Mar 2022",
          description:
            "Delivered process automation into client operations across insurance, healthcare, financial services, logistics, and consumer products, at a firm providing RPA as a service. Owned four to five automations from process discovery through production rollout.",
        },
      ],
      education: [
        {
          role: "Postgraduate — AI for Developers",
          org: "FIAP (Postech)",
          url: "https://postech.fiap.com.br",
          location: "São Paulo, Brazil",
          period: "Aug 2024 — Jun 2025",
        },
        {
          role: "Associate's Degree — Information Technology",
          org: "Tamwood Careers College",
          url: "https://tamwood.com",
          location: "Toronto, Canada",
          mapsUrl: "https://maps.google.com/?q=Toronto,+Canada",
          period: "Jul 2023 — Dec 2023",
        },
        {
          role: "Web Development — Course",
          org: "Cantek IT Program",
          url: "https://futuretek.go.studio/",
          location: "Toronto, Canada",
          mapsUrl: "https://maps.google.com/?q=Toronto,+Canada",
          period: "Aug 2023 — Sep 2023",
        },
        {
          role: "Bachelor's — Systems Analysis & Development",
          org: "FIAP",
          url: "https://fiap.com.br",
          location: "São Paulo, SP, Brazil",
          mapsUrl: "https://maps.google.com/?q=São+Paulo,+SP,+Brazil",
          period: "Feb 2020 — Dec 2021",
        },
        {
          role: "Technical Degree — Information Technology",
          org: "Senac",
          url: "https://sp.senac.br",
          location: "Taboão da Serra, SP, Brazil",
          mapsUrl: "https://maps.google.com/?q=Taboão+da+Serra,+SP,+Brazil",
          period: "Feb 2019 — Jul 2020",
        },
      ],
    },
    contact: {
      title: "Get in touch",
      text: "Open to opportunities with people and companies focused on changing the world through technology and innovation. Have a project in mind or want to collaborate?",
      cta: "Say hello",
    },
    footer: {
      built: "Designed & built by Felipe Ramos Roque",
      rights: "All rights reserved",
    },
    // FEROQ is a trading name, not a registered company — Felipe is the only
    // person behind it. Nothing here may imply staff, offices, or headcount,
    // and the 22-brand platform belongs to his BasicX role, not to FEROQ.
    feroq: {
      eyebrow: "AI · Automation · Software — since 2021",
      tagline: "AI agents, process automation and custom software, built to run in production.",
      intro:
        "FEROQ builds AI agents, intelligent process automation and the software around them for businesses that need results, not experiments. Every project is owned end to end, from the first discovery call through to production support: one point of contact, no handoffs, and a direct line to engineering.",
      ctaPrimary: "Start a conversation",
      ctaSecondary: "Meet the founder",
      servicesTitle: "What we deliver",
      services: [
        {
          title: "AI agents that survive production",
          description:
            "Not demos. Agents with retrieval over your own documents, tool access scoped to what they are actually allowed to do, guardrails on what they say, and tracing so you can see why they did it. Built to be measured, not just shipped.",
        },
        {
          title: "Intelligent process automation",
          description:
            "The repetitive, high-volume work your team still does by hand — data entry, reconciliation, moving records between systems that refuse to talk to each other. Automated in Python, with monitoring and error handling for the day the upstream system changes.",
        },
        {
          title: "The software around it",
          description:
            "APIs, internal tools, dashboards and web applications in TypeScript and Python. The integration work that makes an automation genuinely useful is usually most of the job, so it is part of every engagement.",
        },
      ],
      approachTitle: "How we work",
      approach: [
        {
          title: "Discovery before code",
          description:
            "Every engagement starts by mapping what actually happens today, including the exceptions your team handles without thinking about them. Most automation projects fail here rather than in the code.",
        },
        {
          title: "End-to-end ownership",
          description:
            "Requirements, architecture, delivery and support stay with one accountable lead. Nothing gets lost being passed between a salesperson, an analyst and a developer.",
        },
        {
          title: "Built to be maintained",
          description:
            "Automated tests, CI/CD and monitoring from day one. What we deliver keeps running unattended, and stays clear to whoever maintains it next.",
        },
      ],
      aboutTitle: "Leadership",
      aboutParagraphs: [
        "FEROQ was founded in 2021 by Felipe Ramos Roque, an applied AI engineer based in São Paulo, who leads every engagement directly.",
        "His background spans both sides of the shift in enterprise automation: 20+ production RPA automations for healthcare operations, and today multi-tenant AI agent platforms in production — LangGraph state machines with hybrid retrieval, guardrails and end-to-end tracing. That is why FEROQ approaches AI from the business process, not the prompt.",
        "We serve clients worldwide, remotely, from UTC−3 — a full overlap with the US business day — in English or Portuguese.",
      ],
      contactTitle: "Have a process worth automating?",
      contactText:
        "Tell us what the work looks like today — what your team does by hand, where it breaks, and what it costs you. If it is a good fit, you get a clear proposal for how we would approach it. If it is not, we will say so.",
      contactCta: "Get in touch",
      backLink: "Founder's engineering portfolio",
    },
  },

  pt: {
    nav: {
      about: "Sobre",
      skills: "Skills",
      projects: "Projetos",
      experience: "Experiência",
      contact: "Contato",
    },
    hero: {
      title: "Engenheiro de IA & Automação",
      subtitle:
        "RPA & Soluções em Nuvem · Desenvolvedor Python & TypeScript · Inovando Processos de Negócio",
      pitch:
        "Criando agentes de IA, automações e software — sistemas multiagente atendendo clientes reais de marcas em saúde, varejo e mercado imobiliário. Antes disso, o RPA me ensinou o que realmente quebra em um processo de negócio.",
      viewWork: "Ver meu trabalho",
      getInTouch: "Entrar em contato",
      downloadCV: "Baixar CV",
    },
    about: {
      title: "Sobre mim",
      paragraphs: [
        "Sou engenheiro de IA aplicada e construo agentes que aguentam o contato com usuários reais. Ajudo a construir e opero uma plataforma multi-tenant de agentes de IA que atende 22 marcas em produção — uma máquina de estados escrita à mão em LangGraph, com tool calling, retrieval híbrido, memória por cliente, guardrails e transferência para humano, com tracing de ponta a ponta.",
        "Antes de migrar para arquitetura de agentes, entreguei mais de 20 automações de RPA em produção — e é por isso que enxergo IA de um jeito diferente: sei o que de fato quebra em um processo de negócio, não apenas como contornar com prompt. Esse trabalho eliminou mais de 500 horas de processamento manual por mês em diferentes frentes do negócio e movimenta dezenas de milhares de registros mensais.",
        "Meu stack é Python e TypeScript — LangGraph, FastAPI, PostgreSQL, MongoDB e Redis, Next.js e React, com CI/CD para entrega. Uso Claude Code todos os dias para desenvolvimento e code review, e trato revisar e refinar código gerado por IA como parte do trabalho, não como um atalho. Português nativo, inglês fluente, aberto a trabalho remoto com times globais.",
      ],
    },
    skills: {
      title: "Skills",
      groups: [
        { label: "IA & Agentes", items: ["Agentes de IA", "LangGraph", "LangChain", "RAG", "Guardrails"] },
        { label: "Avaliação & Observabilidade", items: ["Evals", "Langfuse", "LangSmith", "OpenTelemetry"] },
        { label: "Linguagens", items: ["Python", "TypeScript", "JavaScript", "Java"] },
        { label: "Backend & Web", items: ["FastAPI", "Node.js", "React", "Next.js", "APIs REST"] },
        { label: "Automação", items: ["RPA", "n8n", "Selenium", "OpenCV"] },
        { label: "Dados & Cloud", items: ["Kubernetes", "Azure OpenAI", "PostgreSQL", "MongoDB", "Redis", "CI/CD"] },
        {
          label: "Trabalho com Pessoas",
          items: ["Levantamento de Requisitos", "Trabalho com Donos de Processo", "Comunicação Escrita", "Documentação Técnica", "Mentoria de Desenvolvedores", "Colaboração entre Times"],
        },
        {
          label: "Julgamento & Responsabilidade",
          items: ["Responsabilidade Ponta a Ponta", "Análise de Trade-offs", "Atenção a Risco e Privacidade", "Saber Quando Escalar", "Code Review", "Aprendizado Autônomo"],
        },
      ],
    },
    projects: {
      title: "Projetos",
      note: "Os dois projetos open-source são públicos e podem ser executados. Os dois de produção são trabalho para clientes, então descrevem o que construí e decidi em vez de linkar para código.",
      viewLive: "Ver online →",
      labels: { problem: "O problema", built: "O que construí e decidi", outcome: "Resultado" },
      items: [
        {
          title: "support-agent",
          kind: "Open source",
          role: "Autor único",
          problem:
            "Uma demo de agente só mostra o caminho feliz. O que decide se um agente aguenta atender clientes é o que ele faz quando alguém insiste, quando o documento recuperado não cobre a pergunta ou quando quem pergunta não consegue provar quem é.",
          highlights: [
            "Ações privilegiadas são recusadas pela camada de ferramentas antes da verificação de identidade, então a regra vale mesmo que o modelo seja convencido a tentar.",
            "Retrieval híbrido e guardrails de saída que bloqueiam preços inventados, em vez de torcer para o prompt evitar.",
            "Uma suíte de avaliação que pontua comportamento, não redação: qual ferramenta rodou, em que ordem e se a resposta está ancorada no que foi recuperado. Roda em um clone novo, sem chave de API.",
            "Ela separa \"não gravado\" de \"falhando\" como fatos diferentes, e o README nomeia os casos que falham hoje.",
          ],
          outcome:
            "Um registro público e executável de como avalio se um agente está pronto para clientes, incluindo onde este ainda não está.",
          stack: ["Python", "LangGraph", "Anthropic API", "GitHub Actions"],
          repoUrl: "https://github.com/feliperaro/support-agent",
        },
        {
          title: "support-router-lora",
          kind: "Open source · experimento",
          role: "Autor único",
          problem:
            "Um modelo pequeno, ajustado em uma única placa de vídeo de 6 GB, consegue assumir a etapa de roteamento no lugar de um modelo grande com prompt?",
          highlights: [
            "Montei um dataset rotulado (escrito com o Claude e revisado por mim) com casos difíceis separados para teste, e uma checagem de que nenhuma mensagem de teste é paráfrase de uma de treino.",
            "Comparei com regras por palavra-chave, o modelo sem ajuste e dois modelos com prompt, usando o prompt de roteamento de produção sem alterações.",
            "Li os erros, não só a nota: o modelo aprendeu palavras-chave em vez das fronteiras entre categorias, e errou o roteamento de relatos de segurança.",
          ],
          outcome:
            "A resposta foi não para os casos difíceis: 96% em dados de validação fáceis, mas 74% em mensagens ambíguas, contra 97% do modelo grande. Publiquei o resultado negativo com seus limites e o próximo passo que eu tentaria.",
          stack: ["Python", "PyTorch", "LoRA", "Hugging Face"],
          repoUrl: "https://github.com/feliperaro/support-router-lora",
        },
        {
          title: "Plataforma multi-tenant de agentes de IA",
          kind: "Produção · BasicX Solutions",
          role: "Co-construída com um colega",
          problem:
            "Empresas queriam um assistente no WhatsApp com a voz da marca, que conhecesse o catálogo e passasse para uma pessoa na hora certa, e cada marca precisava de uma configuração diferente.",
          highlights: [
            "A conversa é uma máquina de estados explícita, não um prompt único: classificação, retrieval, uso de ferramentas, revisão por um supervisor e transferência para humano são estados separados, com memória em checkpoints.",
            "Regras que precisam ser exatas, como restrição de idade e gatilhos de crise, ficam em código e testes, não no prompt.",
            "Cada marca tem seu serviço isolado, sua base de conhecimento e uma configuração validada e versionada, então a mudança de um cliente não toca o outro.",
            "Tracing de ponta a ponta, com testes de concorrência para as falhas que só aparecem com várias réplicas no ar.",
          ],
          outcome:
            "Em produção para 22 marcas em saúde, varejo, mercado imobiliário e outros setores. Trabalho para clientes, por isso não há repositório público.",
          stack: ["LangGraph", "Python", "FastAPI", "Kubernetes"],
        },
        {
          title: "Um copiloto que sabe quando os dados não bastam",
          kind: "Produção · BasicX Solutions",
          role: "Construí partes dele, junto com colegas",
          problem:
            "Quando alguém faz uma pergunta de negócio a um copiloto de dados, precisa saber se pode confiar no número. Um valor plausível vindo de dados incompletos é pior do que nenhum valor.",
          highlights: [
            "As respostas vêm de definições certificadas de indicadores e dizem quanto do período pedido realmente tem dado, em vez de preencher a lacuna em silêncio.",
            "Tabelas com dados pessoais são protegidas por política: acesso somente agregado, supressão de grupos muito pequenos e detecção de colunas que identificam pessoas.",
            "Uma nova versão do copiloto passa por um canal de candidato, só para administradores, com dado real, antes de qualquer outra pessoa a ver, apoiado por cenários de ensaio rodados contra o modelo real.",
          ],
          outcome:
            "Um copiloto capaz de dizer que não tem dados suficientes para uma pergunta, e um caminho de release que pega regressões antes dos usuários. Trabalho para clientes, por isso não há repositório público.",
          stack: ["JavaScript", "MCP", "Claude"],
        },
        {
          title: "Automação de operações de saúde",
          kind: "Produção · Fiibo",
          role: "Responsável de ponta a ponta por cada automação",
          problem:
            "O back office de um provedor de saúde rodava em trabalho manual repetitivo, espalhado por várias frentes, e boa parte dele vivia em sistemas sem API.",
          highlights: [
            "Conduzi cada uma das mais de 20 automações desde observar como o trabalho acontece de fato, incluindo as exceções, até o deploy e o suporte.",
            "Operei interfaces web, desktop e baseadas em imagem onde nada mais conectava, em Python.",
            "Adicionei dashboards de monitoramento para que quem dependia de uma automação visse falhas e vazão sem precisar me perguntar.",
          ],
          outcome:
            "Mais de 500 horas de processamento manual por mês eliminadas, uma estimativa minha de limite inferior, além de uma classe de erro de digitação que deixou de acontecer.",
          stack: ["Python", "RPA", "Selenium", "OpenCV"],
        },
      ],
    },
    experience: {
      title: "Experiência",
      workLabel: "Trabalho",
      educationLabel: "Formação",
      work: [
        {
          role: "Engenheiro de IA",
          org: "BasicX Solutions",
          url: "https://basicx-solutions.vercel.app/",
          location: "São Paulo, SP, Brasil",
          mapsUrl: "https://maps.google.com/?q=São+Paulo,+SP,+Brasil",
          period: "Out 2025 — Presente",
          description:
            "Co-construo e opero uma plataforma multi-tenant de IA conversacional no WhatsApp, rodando como serviços isolados em Kubernetes para 22 marcas. O agente central é uma máquina de estados LangGraph escrita à mão, cobrindo retrieval, uso de ferramentas, guardrails e transferência para humano, com tracing ponta a ponta em produção.",
        },
        {
          role: "Fundador & Consultor Principal",
          org: "FEROQ",
          url: "/feroq",
          location: "Worldwide",
          // Bare year, to match the English entry and the CVs.
          period: "2021 — Presente",
          description:
            "Consultoria independente entregando agentes de IA, automação inteligente de processos e aplicações full-stack para clientes em saúde, finanças e logística. Conduzo cada projeto de ponta a ponta — descoberta do processo, arquitetura, desenvolvimento, deploy em nuvem e suporte.",
        },
        {
          role: "Desenvolvedor RPA Sênior",
          org: "Fiibo",
          url: "https://fiibo.com.br",
          location: "Fortaleza, CE, Brasil",
          mapsUrl: "https://maps.google.com/?q=Fortaleza,+CE,+Brasil",
          period: "Abr 2024 — Set 2025",
          description:
            "Entreguei mais de 20 automações em produção para as operações de um provedor de saúde, conduzindo cada uma da análise do processo atual até o deploy e o suporte. Redesenhei fluxos manuais de back-office em várias frentes, removendo mais de 500 horas de processamento manual por mês.",
        },
        {
          role: "Analista e Desenvolvedor RPA",
          org: "Cadmus IT Solutions",
          url: "https://cadmus.com.br",
          location: "São Paulo, SP, Brasil",
          mapsUrl: "https://maps.google.com/?q=São+Paulo,+SP,+Brasil",
          period: "Mar 2022 — Set 2022",
          description:
            "Automatizei admissão e desligamento de funcionários de ponta a ponta em RH, gestão de ativos de TI e finanças, provisionando e revogando acessos em plataformas internas. Liderei tecnicamente o trabalho de RPA em Python do time e introduzi seus primeiros padrões de engenharia.",
        },
        {
          role: "Desenvolvedor Python",
          org: "BPA Technologies",
          url: "https://bpatechnologies.com/",
          location: "São Paulo, SP, Brasil",
          mapsUrl: "https://maps.google.com/?q=São+Paulo,+SP,+Brasil",
          period: "Dez 2020 — Mar 2022",
          description:
            "Entreguei automação de processos para operações de clientes em seguros, saúde, serviços financeiros, logística e bens de consumo, numa empresa que fornece RPA como serviço. Fui dono de quatro a cinco automações da descoberta do processo até o rollout em produção.",
        },
      ],
      education: [
        {
          role: "Pós-Graduação — IA para Desenvolvedores",
          org: "FIAP (Postech)",
          url: "https://postech.fiap.com.br",
          location: "São Paulo, Brasil",
          period: "Ago 2024 — Jun 2025",
        },
        {
          role: "Associate's Degree — Tecnologia da Informação",
          org: "Tamwood Careers College",
          url: "https://tamwood.com",
          location: "Toronto, Canadá",
          mapsUrl: "https://maps.google.com/?q=Toronto,+Canada",
          period: "Jul 2023 — Dez 2023",
        },
        {
          role: "Curso — Desenvolvimento Web",
          org: "Cantek IT Program",
          url: "https://futuretek.go.studio/",
          location: "Toronto, Canadá",
          mapsUrl: "https://maps.google.com/?q=Toronto,+Canada",
          period: "Ago 2023 — Set 2023",
        },
        {
          role: "Graduação — Análise e Desenvolvimento de Sistemas",
          org: "FIAP",
          url: "https://fiap.com.br",
          location: "São Paulo, SP, Brasil",
          mapsUrl: "https://maps.google.com/?q=São+Paulo,+SP,+Brasil",
          period: "Fev 2020 — Dez 2021",
        },
        {
          role: "Técnico — Tecnologia da Informação",
          org: "Senac",
          url: "https://sp.senac.br",
          location: "Taboão da Serra, SP, Brasil",
          mapsUrl: "https://maps.google.com/?q=Taboão+da+Serra,+SP,+Brasil",
          period: "Fev 2019 — Jul 2020",
        },
      ],
    },
    contact: {
      title: "Entre em contato",
      text: "Aberto a oportunidades com pessoas e empresas focadas em mudar o mundo através de tecnologia e inovação. Tem um projeto em mente ou quer colaborar?",
      cta: "Diga olá",
    },
    footer: {
      built: "Projetado & desenvolvido por Felipe Ramos Roque",
      rights: "Todos os direitos reservados",
    },
    feroq: {
      eyebrow: "IA · Automação · Software — desde 2021",
      tagline: "Agentes de IA, automação de processos e software sob medida, feitos para rodar em produção.",
      intro:
        "A FEROQ constrói agentes de IA, automação inteligente de processos e o software em volta disso para empresas que precisam de resultado, não de experimento. Cada projeto é conduzido de ponta a ponta, da primeira conversa de levantamento ao suporte em produção: um único ponto de contato, sem repasses e com acesso direto à engenharia.",
      ctaPrimary: "Vamos conversar",
      ctaSecondary: "Conheça o fundador",
      servicesTitle: "O que entregamos",
      services: [
        {
          title: "Agentes de IA que aguentam produção",
          description:
            "Não são demos. Agentes com retrieval sobre os seus próprios documentos, acesso a ferramentas restrito ao que eles realmente podem fazer, guardrails sobre o que dizem e tracing para você ver por que agiram assim. Feitos para serem medidos, não apenas entregues.",
        },
        {
          title: "Automação inteligente de processos",
          description:
            "O trabalho repetitivo e de alto volume que seu time ainda faz na mão — digitação, conciliação, mover registros entre sistemas que se recusam a conversar. Automatizado em Python, com monitoramento e tratamento de erro para o dia em que o sistema de origem mudar.",
        },
        {
          title: "O software em volta",
          description:
            "APIs, ferramentas internas, dashboards e aplicações web em TypeScript e Python. O trabalho de integração que torna uma automação realmente útil costuma ser a maior parte do serviço, por isso faz parte de todo projeto.",
        },
      ],
      approachTitle: "Como trabalhamos",
      approach: [
        {
          title: "Levantamento antes do código",
          description:
            "Todo projeto começa mapeando o que de fato acontece hoje, incluindo as exceções que seu time resolve no automático sem nem perceber. A maioria dos projetos de automação falha aí, não no código.",
        },
        {
          title: "Responsabilidade de ponta a ponta",
          description:
            "Requisitos, arquitetura, entrega e suporte ficam com um único responsável. Nada se perde sendo repassado entre um vendedor, um analista e um desenvolvedor.",
        },
        {
          title: "Feito para ser mantido",
          description:
            "Testes automatizados, CI/CD e monitoramento desde o primeiro dia. O que entregamos continua rodando sem supervisão e faz sentido para quem for manter depois.",
        },
      ],
      aboutTitle: "Liderança",
      aboutParagraphs: [
        "A FEROQ foi fundada em 2021 por Felipe Ramos Roque, engenheiro de IA aplicada em São Paulo, que conduz pessoalmente cada projeto.",
        "Sua trajetória cobre os dois lados da mudança na automação corporativa: mais de 20 automações de RPA em produção para operações de saúde e, hoje, plataformas multi-tenant de agentes de IA em produção — máquinas de estado em LangGraph com retrieval híbrido, guardrails e tracing de ponta a ponta. Por isso a FEROQ aborda IA a partir do processo de negócio, não do prompt.",
        "Atendemos clientes no mundo todo, remotamente, a partir do UTC−3 — com sobreposição total ao horário comercial dos EUA — em português ou inglês.",
      ],
      contactTitle: "Tem um processo que vale automatizar?",
      contactText:
        "Conte como o trabalho funciona hoje — o que seu time faz na mão, onde quebra e quanto isso custa. Se fizer sentido, você recebe uma proposta clara de como abordaríamos. Se não fizer, dizemos também.",
      contactCta: "Fale com a gente",
      backLink: "Portfólio de engenharia do fundador",
    },
  },
};
