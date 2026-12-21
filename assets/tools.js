/* The tools shown on the page. Set hidden: true to keep an entry but not show it. To add a new one, add an object here and a
   screenshot in assets/shots/. Order here is the order on the page. */
window.TOOLS = [
  {
    id: "scorecard",
    name: "SnapScoreCard",
    tagline: "Snap the scorecard, share the result.",
    description:
      "Upload or photograph a league or match scorecard and SnapScoreCard reads it with AI, handwriting included. Check and edit the digital copy, with hard-to-read scores flagged, then download it as PDF, Word or CSV, make a result image for Instagram, or send round a share link.",
    category: "match",
    features: ["Reads handwriting", "PDF · Word · CSV", "Instagram-ready image", "Share links"],
    url: "https://snapscorecard.xyz",
    shot: "assets/shots/snapscorecard.jpg",
    featured: true
  },
  {
    id: "camps",
    name: "Table Tennis Camps",
    tagline: "The weekly feed of table tennis camps around the world.",
    description:
      "Holiday camps, adult and club camps, high-performance and residential camps and skills clinics, for every age and level. Browse as a list, a calendar or a map, filter by week, type and country, and every listing links straight to the organiser's booking page.",
    category: "discover",
    features: ["90+ camps", "List · Calendar · Map", "Refreshed every Friday", "9+ countries"],
    url: "https://table-tennis-camps.vercel.app",
    shot: "assets/shots/table-tennis-camps.jpg",
    featured: true
  },
  {
    id: "masatenisi-turkiye",
    name: "Masa Tenisi Türkiye",
    tagline: "Find where to play table tennis across Türkiye.",
    description:
      "A searchable guide to clubs, private halls, public venues, cafés, universities, personal coaches, federation provincial representatives and shops, by province and district. Browse as a list or on a map, filter by type and city, and open each listing for its address and contact details.",
    category: "discover",
    features: ["81 provinces", "List · Map", "Clubs & coaches", "Works without JavaScript"],
    url: "https://masatenisi-turkiye.vercel.app",
    shot: "assets/shots/masatenisi-turkiye.jpg"
  },
  {
    id: "umpire",
    name: "TT Umpire Study",
    tagline: "Learn the rules of table tennis like an umpire.",
    description:
      "Spaced-repetition flashcards, timed practice tests and a doubles serving-order trainer, all built on the ITTF Laws of Table Tennis and the Handbook for Match Officials. Every card cites its clause. Installs like an app and works offline at venues.",
    category: "learn",
    features: ["365 cards", "Exam-style tests", "Doubles trainer", "Works offline"],
    url: "https://table-tennis-umpire-study.vercel.app",
    shot: "assets/shots/table-tennis-umpire-study.jpg"
  },
  {
    id: "scoreboard",
    name: "TT Scoreboard",
    tagline: "A digital umpire scoreboard for your phone.",
    description:
      "Tap to score, with the server shown automatically, DEUCE and GAME POINT banners, unlimited undo, and full doubles service rotation. Match, expedite, warm-up and time-out timers, yellow and red cards, and a match history with momentum charts. Installs like an app and works offline.",
    category: "match",
    features: ["Singles & doubles", "Timers & cards", "Match history", "Works offline"],
    url: "https://table-tennis-scoreboard-zeta.vercel.app",
    shot: "assets/shots/table-tennis-scoreboard.jpg"
  },
  {
    id: "bench",
    name: "TT Bench",
    tagline: "Search, filter and compare table tennis gear side by side.",
    description:
      "A benchmark of popular rubbers, blades, bats, tables, balls and robots. Ratings for speed, spin, control and durability are normalised to a 10-point scale, with approximate street prices so you can compare like for like.",
    category: "gear",
    features: ["93 products", "6 categories", "Speed · Spin · Control", "Side-by-side compare"],
    url: "https://table-tennis-bench.vercel.app",
    shot: "assets/shots/table-tennis-bench.jpg"
  },
  {
    id: "awesome",
    name: "Awesome Table Tennis",
    tagline: "A curated directory of the best of the sport.",
    description:
      "The best YouTube channels and coaches, pro players to follow, courses and podcasts, equipment reviews and shops, forums and news, clubs across the UK, and ping pong bars around the world. Suggestions are welcome as issues or pull requests.",
    category: "discover",
    features: ["Coaches & creators", "Gear shops", "Clubs & venues", "Community-curated"],
    url: "https://awesome-table-tennis.vercel.app",
    shot: "assets/shots/awesome-table-tennis.jpg"
  },
  {
    id: "league-site",
    name: "Hertford & District TT League",
    tagline: "A modern rebuild of a league website founded in 1936.",
    description:
      "Fixtures, computed league tables, averages, clubs, teams and players, plus a roll of honour with 725 results going back to 1950. Accessible by design, with adjustable text size, dark colours and pages that work without JavaScript.",
    category: "league",
    features: ["35 pages", "Live league tables", "Honours since 1950", "Accessible"],
    url: "https://hrc-table-tennis.vercel.app",
    hidden: true,
    shot: "assets/shots/hrc-table-tennis.jpg"
  },
  {
    id: "league-calendar",
    name: "HRC League Calendar",
    tagline: "Every HRC fixture for the season, filtered to you.",
    description:
      "Pick your team, then your name, and see just your matches for the Hertford & District League season. Your choice is remembered, fixtures can be saved to your calendar or printed, and every venue opens in Google Maps.",
    category: "league",
    features: ["Per-player view", "Save to calendar", "Print", "Venue maps"],
    url: "https://hrc-league.vercel.app",
    shot: "assets/shots/hrc-league.jpg"
  },
  {
    id: "summer",
    name: "Summer League Match Calendar",
    tagline: "The club's summer league fixtures, July to September.",
    description:
      "Every summer league fixture on one page, home and away. Tap your name to see exactly which matches are yours, month by month.",
    category: "league",
    features: ["Tap your name", "Home & away", "Month by month"],
    url: "https://hrc-summer-schedule.vercel.app",
    shot: "assets/shots/hrc-summer-schedule.jpg"
  }
];

window.CATEGORIES = {
  all: { label: "All tools" },
  discover: { label: "Discover", color: "#e0660f" },
  learn: { label: "Learn", color: "#1f9a6b" },
  match: { label: "Match day", color: "#7b5ad6" },
  gear: { label: "Gear", color: "#d4434f" },
  league: { label: "Leagues & clubs", color: "#3567c9" }
};

/* The "need a page like these?" box in the Club tools section. */
window.LEAD = {
  email: "kipergil@gmail.com",
  subject: "Club page enquiry: a table tennis page for my club",
  body:
    "Hi,\n\n" +
    "I saw your club tools on Table Tennis Tools and I'd like a similar page for my club or league.\n\n" +
    "Club / league name:\n" +
    "Where we play:\n" +
    "What we need (fixture calendar, league website, results, other):\n" +
    "Existing website (if any):\n" +
    "Ideal timing:\n\n" +
    "Thanks,\n"
};
