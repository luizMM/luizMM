/**
 * ============================================================
 *  data.js — Informações de Luiz Miguel Moraes Berredo
 * ============================================================
 */

const DATA = {

  // ─── INFORMAÇÕES PESSOAIS ─────────────────────────────────
  nome: "Luiz Miguel Moraes Berredo",
  subtitulo: "Engenharia de Computação · Insper · São Paulo, SP",
  descricao: "Estudante de Engenharia de Computação focado em AI Engineering, sistemas LLM, cloud e desenvolvimento de aplicações escaláveis.",
  localizacao: "São Paulo, SP",
  disponibilidade: "Buscando estágio",
  experiencia: "Insper — 2022–2028",

  sobre: {
    p1: "Sou estudante de Engenharia de Computação no Insper com foco em AI Engineering e Engenharia de Software. Tenho experiência prática com construção de sistemas de IA, integração de LLMs via API, infraestrutura cloud e desenvolvimento em baixo nível com C e sistemas embarcados.",
    p2: "Busco estágio em AI Engineering ou Engenharia de Software, onde possa aplicar meu conhecimento em agentes LLM, APIs, deploy de aplicações e infraestrutura escalável em cloud.",
  },

  iniciais: "LM",

  // ─── BADGES ───────────────────────────────────────────────
  badges: [
    "AI Engineering",
    "LLMs & Agentes",
    "Cloud & Infra",
    "Sistemas Embarcados",
    "Inglês Avançado (B2)",
  ],

  // ─── HABILIDADES ──────────────────────────────────────────
  habilidades: [
    {
      categoria: "IA & Machine Learning",
      icone: "🤖",
      items: [
        { nome: "LLMs & Agentes (OpenAI/Groq)", nivel: 80 },
        { nome: "Scikit-Learn / CRISP-DM",       nivel: 75 },
        { nome: "Pandas & NumPy",                nivel: 80 },
        { nome: "Encadeamento de Prompts",        nivel: 82 },
      ],
    },
    {
      categoria: "Linguagens",
      icone: "💻",
      items: [
        { nome: "Python",  nivel: 80 },
        { nome: "C",       nivel: 85 },
        { nome: "Java",    nivel: 60 },
        { nome: "Node.js", nivel: 55 },
      ],
    },
    {
      categoria: "Cloud & Infraestrutura",
      icone: "☁️",
      items: [
        { nome: "OpenStack / MaaS / Juju", nivel: 75 },
        { nome: "Linux CLI",               nivel: 80 },
        { nome: "Git & GitHub",            nivel: 85 },
        { nome: "IaC / SLA / DR",          nivel: 65 },
      ],
    },
    {
      categoria: "Bancos de Dados",
      icone: "🗄️",
      items: [
        { nome: "SQL Avançado (MySQL)",           nivel: 80 },
        { nome: "NoSQL (Redis, MongoDB, Cassandra)", nivel: 70 },
        { nome: "MapReduce & Spark",              nivel: 65 },
      ],
    },
    {
      categoria: "Hardware & Embarcados",
      icone: "🔌",
      items: [
        { nome: "Raspberry Pi Pico / GPIO",    nivel: 80 },
        { nome: "RTOS (FreeRTOS)",             nivel: 75 },
        { nome: "C — POSIX / Threads / Mutex", nivel: 85 },
        { nome: "Sensores I2C/UART/ADC",       nivel: 72 },
      ],
    },
  ],

  // ─── PROJETOS ─────────────────────────────────────────────
  projetos: [
    {
      nome: "Sistema Ghost",
      descricao: "Assistente de IA autônomo com pipeline completo: STT via Whisper, LLMs via API com encadeamento de prompts e automações, TTS e integração física com Raspberry Pi.",
      tags: ["Python", "C", "LLMs", "Whisper", "Raspberry Pi"],
      categoria: "ia",
      github: null,
      demo: null,
      destaque: true,
    },
    {
      nome: "Infraestrutura de Nuvem Privada",
      descricao: "Deploy de aplicações em OpenStack com MaaS, Juju e IaC. Configuração de redes virtuais SDN, VMs, SLA e estratégias de Disaster Recovery.",
      tags: ["OpenStack", "MaaS", "Juju", "IaC", "Linux"],
      categoria: "cloud",
      github: null,
      demo: null,
      destaque: true,
    },
    {
      nome: "Computação Embarcada — APS",
      descricao: "Jogo Genius em baremetal e controle Bluetooth para jogo com RTOS (FreeRTOS) no Raspberry Pi Pico. Integração de sensores IMU MPU6050.",
      tags: ["C", "FreeRTOS", "Raspberry Pi Pico", "Bluetooth", "I2C"],
      categoria: "embarcados",
      github: null,
      demo: null,
      destaque: false,
    },
    {
      nome: "Pipelines de ML",
      descricao: "Modelos preditivos com Scikit-Learn aplicando CRISP-DM, PCA, K-Means, UMAP e t-SNE. Projetos com datasets Titanic e California Housing.",
      tags: ["Python", "Scikit-Learn", "Pandas", "NumPy", "Jupyter"],
      categoria: "ia",
      github: null,
      demo: null,
      destaque: false,
    },
    {
      nome: "Web Downloader Multithreaded",
      descricao: "Aplicação de rede em C com concorrência POSIX: threads, semáforos, mutexes e barreiras. Finder Thread para busca paralela de recursos.",
      tags: ["C", "POSIX", "Threads", "Redes"],
      categoria: "sistemas",
      github: null,
      demo: null,
      destaque: false,
    },
  ],

  // ─── EDUCAÇÃO & CERTIFICAÇÕES ─────────────────────────────
  educacao: [
    {
      tipo: "graduacao",
      titulo: "Engenharia de Computação",
      instituicao: "Insper",
      local: "São Paulo, SP",
      periodo: "Ago 2022 — Jan 2028 (previsão)",
      descricao: "Graduação em Engenharia de Computação.",
    },
  ],

  certificacoes: [
    {
      nome: "Fundamentals of Accelerated Computing with OpenACC",
      emissor: "NVIDIA",
      ano: "2025",
      icone: "🟢",
    },
  ],

  idiomas: [
    { idioma: "Português", nivel: "Nativo" },
    { idioma: "Inglês",    nivel: "Avançado — B2.1" },
  ],

  // ─── CONTATO ──────────────────────────────────────────────
  contato: [
    { label: "GitHub",   href: "https://github.com/luizMM",                icone: "gh" },
    { label: "LinkedIn", href: "https://linkedin.com/in/luizmmb",           icone: "li" },
    { label: "E-mail",   href: "mailto:luizmmb1@al.insper.edu.br",          icone: "em" },
  ],

  // ─── TERMINAL ─────────────────────────────────────────────
  terminalLinhas: [
    { tipo: "comment", texto: "// luiz miguel — engenharia de computação" },
    { tipo: "cmd",     texto: "whoami" },
    { tipo: "output",  texto: "AI Engineering · Cloud · Embarcados" },
    { tipo: "cmd",     texto: "cat skills.txt" },
    { tipo: "output",  texto: "Python · C · LLMs · OpenStack · FreeRTOS" },
    { tipo: "cmd",     texto: "ls projetos/" },
    { tipo: "output",  texto: "ghost/  cloud-infra/  embedded-aps/  ml-pipelines/" },
    { tipo: "cmd",     texto: "echo $OBJETIVO" },
    { tipo: "output",  texto: "🎯 estágio em AI Engineering ou Eng. Software" },
  ],
};
