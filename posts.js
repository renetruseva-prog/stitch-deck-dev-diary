/*
  STITCH DECK — DEV DIARY ENTRIES
  ================================
  Add a new entry at the TOP of the list every day you work.
  Copy the template below, fill it in, save, commit, push. Done.

  Every list item can be plain text:          "Read the Raspberry Pi docs"
  or a link:                                   { text: "Raspberry Pi docs", url: "https://..." }
  Images go in /assets:                        images: [{ src: "assets/photo.jpg", alt: "What it shows" }]
  Benchmarks (optional) are rows in a table:   benchmarks: [{ option: "Pi 5", notes: "Fast, needs active cooling", verdict: "Pick" }]

  TEMPLATE — copy from { to }, and keep the comma between entries:

  {
    date: "2026-12-09",
    title: "Short title of what you did today",
    tags: ["research"],
    summary: "One or two sentences: what happened today.",
    resources: [],      // 1. Which resources did you consult?
    feedback: [],       // 2. What feedback did you receive?
    tech: [],           // 3. Which technologies did you investigate?
    benchmarks: [],     //    ...and benchmarks (optional)
    stuck: [],          // 4. What difficulties did you encounter? What are you stuck on?
    next: [],           // 5. Plan of action for the next step? What would you do differently?
    images: []
  },
*/

window.POSTS = [
  {
    date: "2026-12-07",
    title: "From idea to pitch",
    tags: ["pitch", "research", "planning"],
    summary: "Turned my idea into a concrete plan: a handheld cyberdeck where I draw embroidery patterns on a grid, save them in a gallery and send them to an embroidery machine. Built my pitch deck, research question and a 9-week planning.",
    resources: [
      "The passion project briefing (research question, blog and GitHub requirements)",
      "Pixel-art editors in the browser: how a grid drawing tool works",
      "Grid charts and cross-stitch charts: symbols, colour legends, how a pattern is read",
      "Crochet tapestry by @destiny.makes: grid art turned into yarn",
      "Korean knitting games: playful, tactile feedback I want for my own interface",
      "Claude (AI assistant) to structure the pitch deck, research question and planning"
    ],
    feedback: [
      "No coach feedback yet: the pitch is tomorrow. Feedback from the pitch goes in the next entry."
    ],
    tech: [
      "Cyberdeck: a self-built portable computer, usually a single-board computer + screen + battery in a custom case",
      "Single-board computers (Raspberry Pi as the main candidate) to run the editor",
      "Embroidery file formats: .PES (Brother) and .DST (Tajima) are common, still need to check which my machine reads",
      "Figma for the UI design before I code it"
    ],
    benchmarks: [],
    stuck: [
      "I don't know yet which embroidery machine I'll have access to, and the file format depends on it",
      "Scope: hardware, an editor app and a machine pipeline in 9 weeks is a lot, so I need to keep each sprint small",
      "The jury date (7 February) is a Sunday: need to double-check it"
    ],
    next: [
      "Pitch presentation on 8 December",
      "Set up the public GitHub repo, project board and milestones",
      "Compare single-board computers and touchscreens, and order parts by Friday 11 December",
      "Find out which embroidery machine I can use and which file format it needs"
    ],
    images: [
      { src: "assets/pixelart_editor.png", alt: "Pixel-art editor with a heart drawn on a grid" },
      { src: "assets/crochet_tapestry.png", alt: "Crochet tapestry wall hanging by @destiny.makes" }
    ]
  }
];
