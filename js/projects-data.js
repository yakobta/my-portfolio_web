/* ==========================================================================
   Project data
   --------------------------------------------------------------------------
   This array is intentionally plain data so it can be moved to a database,
   CMS, or JSON endpoint later without changing the rendering code.

   Fields
   ------
   id          Unique slug (string, required)
   title       Project name (string, required)
   description Short summary (string, required)
   tags        Array of labels (defaults to [])
   url         Optional live / repository URL. When present the title becomes
               a link and a hover arrow appears.
   image       Optional path to a project image, e.g. "assets/projects/x.jpg".
               Leave empty when the project has no cover.
   year        Optional year label, available for future layouts.
   ========================================================================== */

window.portfolioProjects = [
  {
    id: "ethiomind",
    title: "AI-Powered Educational App",
    categories: ["Education", "AI Applications", "In Development"],
    technologies: [],
    description:
      "An Ethiopian education technology platform focused on making educational resources more accessible through AI-assisted learning tools. The platform explores practical learning support designed around the needs of Ethiopian students.",
    url: "https://github.com/yakobta/EthioMind",
    image: "assets/projects/ethiomind-preview.svg",
    imageAlt: "Generated EthioMind concept preview showing textbooks, AI tutoring, and connected learning ideas",
    thumbnailPlaceholder: "AI Learning Platform",
    thumbnailTone: "learning",
    year: "2025"
  },
  {
    id: "memori",
    title: "Memori",
    categories: ["AI Engineering", "Agent Memory", "Hackathon"],
    technologies: ["Python", "TypeScript", "LLM Integration"],
    description:
      "Explored Memori, an AI agent memory infrastructure project that supports persistent, structured memory across conversations and agent executions. The project explores long-term conversation memory, information retrieval, LLM integration, Python and TypeScript SDKs, and agent memory architecture. This fork was explored as a CodeSprint Hackathon participation project.",
    url: "https://github.com/yakobta/Memori",
    originalUrl: "https://github.com/MemoriLabs/Memori",
    originalName: "MemoriLabs/Memori",
    image: "assets/projects/memori-preview.svg",
    imageAlt: "Generated Memori concept preview showing agent memory flow, structured storage, and recall",
    thumbnailPlaceholder: "Memori · Agent Memory",
    thumbnailTone: "memori",
    year: "2025"
  },
  {
    id: "satellite-ground-station",
    title: "Satellite Ground Station",
    categories: ["Software Engineering", "Backend Systems", "Simulation"],
    technologies: ["Python", "SQLite", "FastAPI", "NumPy", "UDP"],
    description:
      "A Python-based ground station prototype that simulates satellite telemetry, receives packets over UDP, and stores telemetry data in SQLite. Its modular architecture separates simulation, telemetry ingestion, API services, and browser-based monitoring, while exploring orbital calculations and telemetry visualization. This is a software simulation, not a deployed live satellite communications system.",
    url: "https://github.com/yakobta/satellite-system",
    image: "assets/projects/satellite-ground-station-preview.svg",
    imageAlt: "Generated Satellite Ground Station concept preview showing orbital simulation, UDP telemetry, and SQLite records",
    thumbnailPlaceholder: "Ground Station System",
    thumbnailTone: "satellite",
    year: "2025"
  }
];
