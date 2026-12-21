export type Frame = "browser" | "mobile" | "plain";

export type Media =
  | { kind: "image"; src: string; frame: Frame; aspect?: "portrait" }
  | { kind: "video"; mp4: string; webm: string; poster: string; frame: Frame; zoom?: number };

/**
 * How a project is shown:
 * - featured: large showcase with media
 * - product: medium card with a picture
 * - index: compact row, details on click
 */
export type Tier = "featured" | "product" | "index";

export type Project = {
  id: string;
  name: string;
  role: string;
  period: string;
  /** Sort key — YYYYMM of the end date. Higher is newer. 2099xx pins "present". */
  sort: number;
  tier: Tier;
  /** Optional position inside its tier; lower comes first. Falls back to `sort`. */
  rank?: number;
  /** Showcase name gets the scramble effect. */
  scramble?: boolean;
  summary: string;
  bullets: string[];
  /** Portuguese copy for the PT version of the site. */
  pt: { summary: string; bullets: string[] };
  stack: string[];
  media?: Media;
};

/** Order inside each tier follows `rank`, then the sort key — not the order below. */
const all: Project[] = [
  {
    id: "hades-agent",
    name: "Hades-Agent",
    role: "AI Product Engineer",
    period: "May 2026",
    sort: 209912,
    tier: "featured",
    scramble: true,
    summary: "Native desktop AI assistant running an autonomous agent loop with real-time audio.",
    bullets: [
      "Electron shell centralising global shortcut capture without I/O contention — singleton window pattern with instant hide.",
      "Agentic ReAct loop over the Gemini API: the frontend drives iterations through IPC and picks its own tools (web search, screen capture).",
      "Real-time audio pipeline slicing the signal over WebSockets and IPC into gemini-2.5-flash-native-audio.",
      "Self-evolution daemon that replays historical logs, derives behaviour corrections and writes its own skills as Markdown.",
    ],
    pt: {
      summary: "Assistente de IA nativo para desktop, com um loop de agente autônomo e áudio em tempo real.",
      bullets: [
        "Shell em Electron que centraliza a captura de atalhos globais sem disputa de I/O — janela singleton que se esconde na hora.",
        "Loop agêntico ReAct sobre a API do Gemini: o frontend conduz as iterações via IPC e escolhe as próprias ferramentas (busca na web, captura de tela).",
        "Pipeline de áudio em tempo real que fatia o sinal por WebSockets e IPC até o gemini-2.5-flash-native-audio.",
        "Daemon de autoevolução que relê logs antigos, deduz correções de comportamento e escreve as próprias skills em Markdown.",
      ],
    },
    stack: ["Electron", "Node.js", "Gemini API", "TypeScript"],
    media: { kind: "image", src: "/images/icon.png", frame: "plain" },
  },
  {
    id: "ghostcommit",
    name: "GhostCommit",
    role: "Creator & Software Engineer",
    period: "May 2026",
    sort: 209911,
    tier: "product",
    rank: 2,
    summary: "Open-source VS Code extension automating programmatic commits through the GitHub API.",
    bullets: [
      "VS Code API listeners intercepting edits in real time, whether written by a human or an autonomous agent.",
      "Programmatic commits via @octokit/rest with Base64 payload pushes and no token persisted to disk.",
      "Native SVG engine written in plain TypeScript, injected into the README to defeat GitHub static-asset caching.",
      "Non-blocking I/O: in-memory buffering with debouncing, plus obfuscation of client and confidential file names.",
    ],
    pt: {
      summary: "Extensão open-source para VS Code que automatiza commits programáticos pela API do GitHub.",
      bullets: [
        "Listeners da API do VS Code que interceptam edições em tempo real, feitas por uma pessoa ou por um agente autônomo.",
        "Commits programáticos via @octokit/rest com payloads em Base64, sem nenhum token salvo em disco.",
        "Motor de SVG nativo escrito em TypeScript puro e injetado no README para driblar o cache de arquivos estáticos do GitHub.",
        "I/O sem bloqueio: buffer em memória com debounce, além de ofuscação de nomes de clientes e de arquivos confidenciais.",
      ],
    },
    stack: ["TypeScript", "VS Code API", "Node.js", "Octokit"],
    media: { kind: "image", src: "/images/ghostcommit-icon.png", frame: "plain" },
  },
  {
    id: "bloom",
    name: "Bloom",
    role: "Software Engineer",
    period: "May 2026",
    sort: 202605,
    tier: "product",
    rank: 1,
    summary: "Serverless telehealth platform on native WebRTC with zero-auth patient access.",
    bullets: [
      "Peer-to-peer signalling built on Supabase Broadcast and STUN servers — zero cost at rest.",
      "Zero-auth flow: unique UUIDs on Next.js dynamic routes drop the patient straight into a waiting room, no account required.",
      "Edge-level extension blocking on file transfer, with Web Push notifications wired to the database.",
    ],
    pt: {
      summary: "Plataforma serverless de telessaúde sobre WebRTC nativo, com acesso do paciente sem login.",
      bullets: [
        "Sinalização peer-to-peer sobre Supabase Broadcast e servidores STUN — custo zero em repouso.",
        "Fluxo sem login: UUIDs únicos em rotas dinâmicas do Next.js levam o paciente direto para a sala de espera, sem precisar de conta.",
        "Bloqueio de extensões na borda durante o envio de arquivos, com notificações Web Push ligadas ao banco.",
      ],
    },
    stack: ["TypeScript", "Next.js", "Supabase", "WebRTC"],
    media: { kind: "image", src: "/images/bloom.png", frame: "browser" },
  },
  {
    id: "hadespay",
    name: "HadesPay",
    role: "Full-Stack Software Engineer",
    period: "Dec 2025 — Feb 2026",
    sort: 202602,
    tier: "featured",
    scramble: true,
    summary:
      "Multitenant billing-automation gateway orchestrating AI agents over WhatsApp, with RAG and RLS.",
    bullets: [
      "Redis rolling-window debounce grouping fragmented messages, cutting LLM spend sharply.",
      "Circuit breaker isolating upstream instability, plus the Outbox pattern with arq workers for replay.",
      "Vector search via native pgvector with HNSW indexes for fast semantic context injection.",
    ],
    pt: {
      summary: "Gateway multitenant de automação de cobranças que orquestra agentes de IA no WhatsApp, com RAG e RLS.",
      bullets: [
        "Debounce em janela deslizante no Redis que agrupa mensagens fragmentadas e corta bastante o gasto com LLM.",
        "Circuit breaker isolando instabilidade externa, mais o padrão Outbox com workers arq para reprocessamento.",
        "Busca vetorial com pgvector nativo e índices HNSW para injetar contexto semântico rápido.",
      ],
    },
    stack: ["Python", "FastAPI", "PostgreSQL", "Redis"],
    media: {
      kind: "video",
      mp4: "/videos/discord-bot.mp4",
      webm: "/videos/discord-bot.webm",
      poster: "/images/hadespay-poster.webp",
      frame: "browser",
    },
  },
  {
    id: "cryptoswift",
    name: "CryptoSwift Pay",
    role: "Backend Engineer",
    period: "Nov 2025",
    sort: 202511,
    tier: "index",
    summary: "No-KYC gateway automating multi-cryptocurrency payments through NowPayments.",
    bullets: [
      "Native REST consumption generating throwaway addresses per session.",
      "Async IPN routines capturing, parsing and cryptographically validating confirmed payments.",
    ],
    pt: {
      summary: "Gateway sem KYC que automatiza pagamentos em várias criptomoedas pela NowPayments.",
      bullets: [
        "Consumo nativo da API REST, gerando endereços descartáveis por sessão.",
        "Rotinas IPN assíncronas que capturam, interpretam e validam criptograficamente os pagamentos confirmados.",
      ],
    },
    stack: ["Python", "REST APIs", "Webhooks", "JSON"],
  },
  {
    id: "clonemaster",
    name: "CloneMaster Bot",
    role: "Software Engineer",
    period: "Sep 2025",
    sort: 202509,
    tier: "index",
    summary: "Telegram mirroring bot built for low-latency media concurrency.",
    bullets: [
      "Event-driven MTProto through Telethon, parsing simultaneous payloads across multiple channels.",
      "Dedicated async upload and download queues, isolated so the primary thread never stalls.",
    ],
    pt: {
      summary: "Bot de espelhamento para Telegram, feito para mídia concorrente com baixa latência.",
      bullets: [
        "MTProto orientado a eventos via Telethon, processando payloads simultâneos de vários canais.",
        "Filas assíncronas próprias de upload e download, isoladas para a thread principal nunca travar.",
      ],
    },
    stack: ["Python", "Telethon", "AsyncIO", "Streams"],
  },
  {
    id: "socialbuddy",
    name: "SocialBuddy",
    role: "Software Engineer",
    period: "Aug 2025",
    sort: 202508,
    tier: "index",
    summary: "Multi-token orchestration engine for scalable Telegram engagement.",
    bullets: [
      "Centralised dispatch driving a fleet in parallel against specific channels and posts.",
      "Anti-flood HTTP queueing with jitter, to work around aggressive FloodWait limits.",
    ],
    pt: {
      summary: "Motor de orquestração com vários tokens para engajamento escalável no Telegram.",
      bullets: [
        "Disparo centralizado que conduz uma frota em paralelo contra canais e posts específicos.",
        "Fila HTTP anti-flood com jitter, para contornar os limites agressivos de FloodWait.",
      ],
    },
    stack: ["Python", "Telebot", "AsyncIO", "Rate Limits"],
  },
  {
    id: "mercadolink",
    name: "MercadoLink Bot",
    role: "Software Engineer",
    period: "Jul 2025",
    sort: 202507,
    tier: "index",
    summary: "Native Telegram checkout with automated fulfilment through Mercado Pago.",
    bullets: [
      "Inline-keyboard storefront driving catalogue browsing entirely inside the chat client.",
      "Autonomous fulfilment: gateway webhooks intercepted, digital media released to approved buyers automatically.",
    ],
    pt: {
      summary: "Checkout nativo no Telegram com entrega automática via Mercado Pago.",
      bullets: [
        "Vitrine com teclado inline: a navegação pelo catálogo acontece inteira dentro do chat.",
        "Entrega autônoma: os webhooks do gateway são interceptados e a mídia digital é liberada sozinha para quem teve a compra aprovada.",
      ],
    },
    stack: ["Python", "Telebot", "Mercado Pago"],
  },
  {
    id: "passguard",
    name: "PassGuard OSINT",
    role: "Security Engineer",
    period: "Feb 2025",
    sort: 202502,
    tier: "index",
    summary: "Open-source intelligence tool for leaked-credential detection and monitoring.",
    bullets: [
      "Cyclic sweeps against major breach corpora (HIBP and others) over REST.",
      "SHA-256 k-anonymity range queries — the plaintext password never leaves the client.",
    ],
    pt: {
      summary: "Ferramenta de OSINT para detectar e monitorar credenciais vazadas.",
      bullets: [
        "Varreduras cíclicas nas principais bases de vazamentos (HIBP e outras) via REST.",
        "Consultas por faixa com k-anonimato em SHA-256 — a senha em texto puro nunca sai do cliente.",
      ],
    },
    stack: ["Python", "OSINT", "Cryptography", "REST"],
  },
  {
    id: "zomboid-discord",
    name: "Real-Time Discord Integration",
    role: "Software Engineer",
    period: "Jul 2024",
    sort: 202407,
    tier: "featured",
    scramble: true,
    summary: "Telemetry bot bridging dedicated Project Zomboid servers to Discord over raw UDP.",
    bullets: [
      "Async UDP client querying servers with binary packets over the Valve A2S_INFO protocol.",
      "Sliding-window polling with caching, so the poller never turns into an accidental DDoS.",
      "Queued rich-embed edits to stay inside Discord gateway rate limits.",
    ],
    pt: {
      summary: "Bot de telemetria que liga servidores dedicados de Project Zomboid ao Discord via UDP puro.",
      bullets: [
        "Cliente UDP assíncrono que consulta os servidores com pacotes binários do protocolo A2S_INFO da Valve.",
        "Polling em janela deslizante com cache, para a consulta nunca virar um DDoS acidental.",
        "Edições de embed enfileiradas para respeitar os rate limits do gateway do Discord.",
      ],
    },
    stack: ["Node.js", "UDP Sockets", "Discord API"],
    media: {
      kind: "image",
      src: "/images/discord-bot-preview.png",
      frame: "plain",
      aspect: "portrait",
    },
  },
  {
    id: "yt-link-player",
    name: "YT-Link-Player",
    role: "Software Engineer",
    period: "Aug — Sep 2023",
    sort: 202309,
    tier: "featured",
    scramble: true,
    summary: "Minimal desktop music player built around a very small RAM footprint.",
    bullets: [
      "Trimmed Electron runtime focused almost purely on audio extraction and conversion.",
      "YouTube Data API v3 with async pagination over deep URLs, working around Google restrictions.",
      "System tray integration hooked into the OS lifecycle, non-obstructive by design.",
    ],
    pt: {
      summary: "Player de música minimalista para desktop, pensado para gastar muito pouca RAM.",
      bullets: [
        "Runtime Electron enxuto, focado quase só em extrair e converter áudio.",
        "YouTube Data API v3 com paginação assíncrona em URLs profundas, contornando restrições do Google.",
        "Integração com a bandeja do sistema ligada ao ciclo de vida do SO, sem atrapalhar o uso.",
      ],
    },
    stack: ["Electron.js", "Node.js", "YouTube API"],
    media: {
      kind: "video",
      mp4: "/videos/youtube-link-player-showcase.mp4",
      webm: "/videos/youtube-link-player-showcase.webm",
      poster: "/images/yt-link-player-poster.webp",
      frame: "browser",
      zoom: 2,
    },
  },
];

export const projects = [...all].sort((a, b) => b.sort - a.sort);
export const byTier = (tier: Tier) =>
  projects
    .filter((p) => p.tier === tier)
    .sort((a, b) => (a.rank ?? Infinity) - (b.rank ?? Infinity) || b.sort - a.sort);
