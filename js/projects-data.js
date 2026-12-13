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
    tags: ["Education", "Technology", "In development"],
    description:
      "An Ethiopian education technology platform for students that is being developed to make learning resources and AI-assisted study support more accessible. The project is focused on practical educational needs and currently remains in development.",
    url: "",
    image: "",
    imageAlt: "AI-Powered Educational App interface preview",
    thumbnailPlaceholder: "AI Learning Platform",
    thumbnailTone: "learning",
    year: "2025"
  },
  {
    id: "satellite-ground-station",
    title: "Satellite Ground Station",
    tags: ["Python", "SQLite", "FastAPI", "NumPy"],
    description:
      "A software simulation that generates satellite telemetry, receives packets over UDP, and stores telemetry in SQLite. A FastAPI service exposes the data, with a browser dashboard for monitoring the simulated system. This is not a live satellite communications deployment.",
    url: "https://github.com/yakobta/satellite-system",
    image: "",
    imageAlt: "Satellite ground station system interface preview",
    thumbnailPlaceholder: "Ground Station System",
    thumbnailTone: "satellite",
    year: "2025"
  }
];
