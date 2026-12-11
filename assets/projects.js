/*
  All project content lives here. To add a project or a case study later,
  edit this list — every page (home, project pages) reads from it.
  folder: the project's folder in "portfolio images" (or a path like ~/Desktop/x);
  only files in its include/ (or included/) subfolder are used (run site/tools/sync_portfolio.py after changing them).
  cover: made from the include/ file with "cover" in its name. with no such file,
  name any image here and it is used for the home-page card only.
  website, credits, problem and solution ({ title, text }) are optional.
  keep_order: true leaves images in the order listed instead of opening with the cover.
  images: files inside assets/img/<slug>/ ; the first one is the hero.
  wrap files in [ ] to show them side by side at the same height; .mp4 files
  play as looping videos. images are never cropped, except
  zoom: ["file.jpg"] — fills its side-by-side row by zooming in slightly, for a photo
  whose background can't be continued.
  shave: { "file.jpg": 0.02 } — cuts that share off every side of a picture
  (for stray white edges), keeping its shape.
  projects are listed newest first.
*/
window.PROJECTS = [
  {
    slug: "feel-it-out",
    folder: "Feel It Out",
    title: "feel it out",
    type: "ui/ux, branding, campaign, art direction, motion",
    year: "2026",
    website: "https://wwinnieliu.github.io/Feel-It-Out/",
    overview:
      "Feel It Out is an app and campaign designed for people who struggle with their mental health. Its main focus is to encourage them to slow down, notice how they are feeling and accept those emotions instead of pushing them aside. By logging their moods over time, users can begin to see patterns in what they feel and better understand when they may need additional support.",
    problem: {
      text: "People who struggle with mental health often have difficulty managing and expressing their emotions. Many keep their thoughts and feelings to themselves out of concern that others will not validate them. When these emotions go unspoken, they become harder to understand, and it can be unclear when it is time to ask for help.",
    },
    solution: {
      text: "Feel It Out allows users to log their daily moods and write about what they are experiencing. It offers a private space to be vulnerable and to put into words what may be difficult to say out loud. As trends begin to appear, users can recognize when their feelings need more attention and consider reaching out to a professional.",
    },
    cover: "cover.jpg",
    keep_order: true,
    zoom: ["fio-sticker-mockup-8.jpg"],
    card: "card.jpg",
    images: ["fio-motion.mp4", "fio-characters.mp4", "fio-mockup-video-1.mp4", ["fio-userscreen-mockup-4.jpg", "fio-user-mockup-5.jpg"], ["fio-user-test-3.mp4", "fio-sticker-mockup-8.jpg", "fio-sticker.jpg"], "fio-mockup.jpg"],
    sections: [{title: "brand system", images: ["fio-type-06.jpg", ["fio-color-duos.jpg", "fio-moods.jpg"], ["fio-lines.jpg", "fio-vectors.jpg"], ["fio-mood-colors.jpg", "fio-web-colors.jpg"]]}],
  },
  {
    slug: "track-of-time",
    folder: "track of time",
    title: "track of time",
    type: "campaign, motion, and web",
    year: "2026",
    credits: "Jaime Lai, Kevin Chang, Claude Code",
    website: "https://wwinnieliu.github.io/C2.5-Track-of-Time/#landing",
    overview:
      "Every day, commuters wait beside strangers sharing the same delay, yet no one acknowledges it. Waiting is a set of risograph cards that people fill in with what they’re experiencing while they wait, and an interactive website collects them so visitors can see what everyone else was doing. Vibrant colors turn lost time into a shared, joyful ritual.",
    problem: {
      title: "We wait together, but never really together",
      text: "We think of the minutes on a train platform as dead time. Strangers share the same delay and the same boredom, but no one acknowledges it, so a shared moment goes by unnoticed.",
    },
    solution: {
      title: "Small Cards for a Shared Pause",
      text: "A set of risograph cards handed out on the platform. Riders write about their own wait on the back of a card, which turns a few idle minutes into a record that strangers waiting with them can share.",
    },
    cover: "cover.jpg",
    keep_order: true,
    card_tips: {"source": "cover.JPEG", "tips": [[[[458, 950], [730, 1350]], [[860, 1352], [1000, 1250]]], [[[1000, 1090], [1400, 1352]], [[1910, 950], [1672, 1352]]]]},
    card: "card.jpg",
    images: ["clock-ending.mp4", "track-of-time-motion.mp4", "pb059876.jpg", ["pb059851.jpg", "track-of-time.jpg"], ["cover.jpg", "pb059731.jpg"], ["pb059761.jpg", "pb050426.jpg"], ["pb050367.jpg", "pb050373.jpg"], ["track-of-time-color-palette.jpg", "pb050526.jpg"]],
  },
  {
    slug: "design-justice-network-principles",
    folder: "Design Justice Network Principles",
    title: "design justice network principles",
    type: "editorial, web",
    year: "2026",
    role: "editorial and web designer",
    client: "self directed",
    overview:
      "A response to the Design Justice Network Principles, a manifesto of ten principles on how design can serve communities more equitably. Each dot represents an individual designer, and the lines connecting them show that we’re part of a collaborative whole. Together, they form a flexible grid that adapts to both desktop and mobile.",
    cover: "cover.jpg",
    card: "card.jpg",
    images: ["cover.jpg", ["screen-recording-2026-11-01-at-8-08-58-pm.mp4", "screen-recording-2026-11-01-at-8-11-04-pm.mp4"], ["dsc08163.jpg", "dsc08164.jpg"], ["dsc08166.jpg", "dsc08178.jpg"]],
  },
  {
    slug: "what-we-see-when-we-read",
    folder: "What We See When We Read",
    title: "what we see when we read",
    type: "editorial",
    year: "2026",
    role: "book designer",
    client: "self directed",
    overview:
      "An editorial book based on Peter Mendelsund’s exploration of how we visualize stories as we read. Gradients, a playful palette, and imagery of what I pictured while reading mirror the blurry, ever-shifting images that form in our minds, while expressive but readable typography holds it all together.",
    cover: "cover.jpg",
    shave: { "cover.jpg": 0.02, "isimg-829350.jpg": 0.03 },
    images: ["cover.jpg", "whatweseewhenweread-ezgif-com-optimize.mp4", ["isimg-829350.jpg", "isimg-829749.jpg"], ["isimg-829439.jpg", "isimg-830341.jpg"], "isimg-828333.jpg"],
  },
  {
    slug: "type-specimen",
    folder: "Type Speciman",
    title: "type specimen",
    type: "editorial",
    year: "2026",
    role: "editorial designer",
    client: "self directed",
    overview:
      "A type specimen book showcasing Futura 100, Commuter Sans, and Richmond Text. I layered acetate over paper for a tactile, translucent depth, using color and pattern to give each typeface its own visual world. The spiral binding adds a handmade, zine-like feel.",
    cover: "cover.jpg",
    card: "card.jpg",
    images: ["cover.jpg", "type-specimen.mp4", ["dsc05171.jpg", "dsc05175.jpg"], ["dsc05186.jpg", "dsc05201.jpg"], ["dsc05202.jpg", "dsc05211.jpg"], ["typespecimen-mockup1.jpg", "typespecimen-mockup2.jpg"]],
  },
  {
    slug: "water",
    folder: "Water Infographic",
    title: "water infographic",
    type: "infographic",
    year: "2026",
    role: "designer",
    client: "self directed",
    overview:
      "A data-driven infographic on water usage, sources, pollution, and scarcity across the United States. A deep black background makes the blues pop, while custom water drop illustrations and bold typography turn dense data into something digestible and worth stopping to read.",
    cover: "cover.jpg",
    card: "card.jpg",
    images: ["cover.jpg", "dsc05529.jpg"],
  },
  {
    slug: "nyc-card-deck",
    folder: "NYC Card Deck",
    title: "nyc card deck",
    type: "brand identity",
    year: "2025",
    role: "brand designer",
    client: "self directed",
    overview:
      "A fully playable deck of poker cards celebrating New York City’s most iconic landmarks and symbols. Hand-drawn illustrations capture the city’s nostalgic essence, making the deck both a souvenir and a functional game.",
    cover: "cover.jpg",
    images: ["cover.jpg", "pokercards-compressed.mp4", ["isimg-835591.jpg", "isimg-835705.jpg"], ["isimg-836071.jpg", "isimg-836292.jpg"]],
  },
  {
    slug: "clix",
    folder: "Clix",
    title: "clix",
    type: "packaging, brand identity",
    year: "2025",
    role: "brand, packaging designer",
    client: "self directed",
    overview:
      "Clix is a modular kitchenware concept from an entrepreneurship class, with magnetic attachments that let users customize their pieces to suit how they dine. Drawing on the Muji aesthetic, I designed posters and logos that balance minimalism with a decorative touch.",
    cover: "cover.jpg",
    card: "card.jpg",
    images: ["cover.jpg", ["clix-bowl-mockuo.jpg", "clix-fork-mockup.jpg"], ["entre-mockup.jpg", "entre-mockup-copy-2.jpg"], "entre-logo-design.jpg"],
  },
];
window.MEDIA_VERSION = "1797021351";
