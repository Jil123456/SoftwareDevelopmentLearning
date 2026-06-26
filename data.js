// ============================================================
// SDE Learning Roadmap — Data Module
// ============================================================

export const ROADMAP_DATA = [
  // ── Phase 1 ──────────────────────────────────────────────
  {
    id: "html-css",
    phase: 1,
    title: "HTML & CSS",
    icon: "🎨",
    color: "#f97316",
    startDate: "2026-06-16",
    endDate: "2026-06-29",
    weeks: 2,
    description: "Master semantic markup and modern CSS layout techniques.",
    topics: [
      {
        name: "Semantic HTML",
        done: false,
        resources: [
          { title: "HTML Crash Course (Traversy Media)", url: "https://www.youtube.com/watch?v=UB1O30fR-EE", type: "video" },
          { title: "MDN — HTML Elements", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element", type: "docs" }
        ]
      },
      {
        name: "CSS Box Model",
        done: false,
        resources: [
          { title: "CSS Box Model (Kevin Powell)", url: "https://www.youtube.com/watch?v=rIO5326FgPE", type: "video" },
          { title: "CSS Tricks — Box Model", url: "https://css-tricks.com/the-css-box-model/", type: "article" }
        ]
      },
      {
        name: "Flexbox",
        done: false,
        resources: [
          { title: "Learn Flexbox in 15 Minutes", url: "https://www.youtube.com/watch?v=fYq5JZgZs5A", type: "video" },
          { title: "Flexbox Froggy", url: "https://flexboxfroggy.com/", type: "interactive" },
          { title: "CSS Tricks — Flexbox", url: "https://css-tricks.com/snippets/css/a-guide-to-flexbox/", type: "docs" }
        ]
      },
      {
        name: "CSS Grid",
        done: false,
        resources: [
          { title: "Learn CSS Grid in 20 Minutes", url: "https://www.youtube.com/watch?v=9zBsdzdE4sM", type: "video" },
          { title: "Grid Garden", url: "https://cssgridgarden.com/", type: "interactive" },
          { title: "CSS Tricks — Grid", url: "https://css-tricks.com/snippets/css/complete-guide-grid/", type: "docs" }
        ]
      },
      {
        name: "Responsive Design & Media Queries",
        done: false,
        resources: [
          { title: "Conquering Responsive Layouts (Kevin Powell)", url: "https://courses.kevinpowell.co/conquering-responsive-layouts", type: "course" },
          { title: "Responsive CSS Tutorial", url: "https://www.youtube.com/watch?v=srvUrASNj0s", type: "video" }
        ]
      },
      {
        name: "CSS Variables",
        done: false,
        resources: [
          { title: "CSS Variables (Web Dev Simplified)", url: "https://www.youtube.com/watch?v=sVQnqLcHKBE", type: "video" }
        ]
      },
      {
        name: "Transitions & Animations Basics",
        done: false,
        resources: [
          { title: "CSS Animations (Kevin Powell)", url: "https://www.youtube.com/watch?v=YszONjKpgg4", type: "video" },
          { title: "Animista (Generator)", url: "https://animista.net/", type: "interactive" }
        ]
      }
    ]
  },

  // ── Phase 2 ──────────────────────────────────────────────
  {
    id: "javascript",
    phase: 2,
    title: "JavaScript Fundamentals",
    icon: "⚡",
    color: "#eab308",
    startDate: "2026-06-30",
    endDate: "2026-07-20",
    weeks: 3,
    description: "Deep-dive into core JavaScript and ES6+ features.",
    topics: [
      {
        name: "ES6+ Syntax — let/const, arrow functions, destructuring, spread",
        done: false,
        resources: [
          { title: "Modern JavaScript Crash Course (Traversy)", url: "https://www.youtube.com/watch?v=NCwa_xi0Uuc", type: "video" },
          { title: "JavaScript.info — Fundamentals", url: "https://javascript.info/first-steps", type: "docs" }
        ]
      },
      {
        name: "Closures & Scope",
        done: false,
        resources: [
          { title: "Namaste JS: Closures (Akshay Saini)", url: "https://www.youtube.com/watch?v=qikxEIxsXco", type: "video" },
          { title: "Namaste JS: Block Scope", url: "https://www.youtube.com/watch?v=lW_erSjyMeM", type: "video" }
        ]
      },
      {
        name: "Prototypes & Prototype Chain",
        done: false,
        resources: [
          { title: "Prototypal Inheritance (ColorCode)", url: "https://www.youtube.com/watch?v=1S8SND8tjSg", type: "video" },
          { title: "JavaScript.info — Prototypes", url: "https://javascript.info/prototypes", type: "docs" }
        ]
      },
      {
        name: "Event Loop & Call Stack",
        done: false,
        resources: [
          { title: "What the heck is the event loop? (Philip Roberts)", url: "https://www.youtube.com/watch?v=8aGhZQkoFbQ", type: "video" },
          { title: "Namaste JS: Event Loop", url: "https://www.youtube.com/watch?v=8zKuNo4ay8E", type: "video" }
        ]
      },
      {
        name: "Promises, async/await",
        done: false,
        resources: [
          { title: "Promises (Web Dev Simplified)", url: "https://www.youtube.com/watch?v=DHvZLI7Db8E", type: "video" },
          { title: "Async/Await (Web Dev Simplified)", url: "https://www.youtube.com/watch?v=V_Kr9OSfDeU", type: "video" }
        ]
      },
      {
        name: "Fetch API & JSON",
        done: false,
        resources: [
          { title: "Learn Fetch API In 6 Minutes", url: "https://www.youtube.com/watch?v=cuEtnrL9-H0", type: "video" },
          { title: "Working with Data and APIs (Coding Train)", url: "https://www.youtube.com/playlist?list=PLRqwX-V7Uu6YxDKpFzf_2D84p0cyk4T7X", type: "video" }
        ]
      },
      {
        name: "DOM Manipulation",
        done: false,
        resources: [
          { title: "DOM Manipulation (Web Dev Simplified)", url: "https://www.youtube.com/watch?v=y17RuWUpcgM", type: "video" },
          { title: "JS DOM Crash Course (Traversy)", url: "https://www.youtube.com/watch?v=0ik6X4DJKCc", type: "video" }
        ]
      },
      {
        name: "Event Bubbling & Delegation",
        done: false,
        resources: [
          { title: "Event Bubbling & Delegation (Web Dev Simplified)", url: "https://www.youtube.com/watch?v=XF1_MlZ5l6M", type: "video" }
        ]
      },
      {
        name: "Modules (import/export)",
        done: false,
        resources: [
          { title: "JS Modules (Web Dev Simplified)", url: "https://www.youtube.com/watch?v=cRHQNNiCQgY", type: "video" }
        ]
      }
    ]
  },

  // ── Phase 3 ──────────────────────────────────────────────
  {
    id: "react",
    phase: 3,
    title: "React",
    icon: "⚛️",
    color: "#06b6d4",
    startDate: "2026-07-21",
    endDate: "2026-08-10",
    weeks: 3,
    description: "Build dynamic UIs with React and modern hooks.",
    topics: [
      {
        name: "JSX & Components",
        done: false,
        resources: [
          { title: "Chai aur React Playlist (Hitesh)", url: "https://www.youtube.com/playlist?list=PLu71SKxNbfoDqgPchmvIsL4hTnJIrtige", type: "course" },
          { title: "React Crash Course (Traversy)", url: "https://www.youtube.com/watch?v=LDB4uaJ87e0", type: "video" }
        ]
      },
      {
        name: "Props & State",
        done: false,
        resources: [
          { title: "Props vs State (Web Dev Simplified)", url: "https://www.youtube.com/watch?v=IYvD9oAQ0KU", type: "video" },
          { title: "React.dev — Interactivity", url: "https://react.dev/learn/adding-interactivity", type: "docs" }
        ]
      },
      {
        name: "useState & useEffect",
        done: false,
        resources: [
          { title: "Learn useState In 15 Minutes", url: "https://www.youtube.com/watch?v=O6P86uwfdR0", type: "video" },
          { title: "Learn useEffect In 13 Minutes", url: "https://www.youtube.com/watch?v=0ZJgIjIuY7U", type: "video" }
        ]
      },
      {
        name: "useContext (global state)",
        done: false,
        resources: [
          { title: "Learn useContext In 13 Minutes", url: "https://www.youtube.com/watch?v=5LrDIWkK_Bc", type: "video" }
        ]
      },
      {
        name: "useMemo & useCallback (optimization)",
        done: false,
        resources: [
          { title: "Learn useMemo In 10 Minutes", url: "https://www.youtube.com/watch?v=THL1OPn72vo", type: "video" },
          { title: "Learn useCallback In 8 Minutes", url: "https://www.youtube.com/watch?v=_AyFP5s69N4", type: "video" }
        ]
      },
      {
        name: "React Router (client-side routing)",
        done: false,
        resources: [
          { title: "React Router v6 Tutorial (Net Ninja)", url: "https://www.youtube.com/playlist?list=PL4cUxeGkcC9iVKmtNuCE32bgXLEkTeY_Q", type: "course" }
        ]
      },
      {
        name: "Lifting State Up",
        done: false,
        resources: [
          { title: "Sharing State (react.dev)", url: "https://react.dev/learn/sharing-state-between-components", type: "docs" }
        ]
      },
      {
        name: "Custom Hooks",
        done: false,
        resources: [
          { title: "Custom Hooks (Web Dev Simplified)", url: "https://www.youtube.com/watch?v=6ThIvnVOUKE", type: "video" }
        ]
      },
      {
        name: "Form Handling",
        done: false,
        resources: [
          { title: "React Hook Form Tutorial", url: "https://www.youtube.com/watch?v=RkXv4AXXC_4", type: "video" }
        ]
      },
      {
        name: "Fetching APIs in React",
        done: false,
        resources: [
          { title: "Data Fetching with React Query", url: "https://www.youtube.com/watch?v=r8Dg0KVnfMA", type: "video" }
        ]
      }
    ]
  },

  // ── Phase 4 ──────────────────────────────────────────────
  {
    id: "backend",
    phase: 4,
    title: "Backend — Node.js + Express",
    icon: "🖥️",
    color: "#22c55e",
    startDate: "2026-08-11",
    endDate: "2026-08-31",
    weeks: 3,
    description: "Build robust REST APIs with Node.js and Express.",
    topics: [
      {
        name: "Node.js Runtime & Event Loop",
        done: false,
        resources: [
          { title: "Node.js Crash Course (Traversy)", url: "https://www.youtube.com/watch?v=ENrzD9HAZK4", type: "video" },
          { title: "Node.js Complete Playlist (Piyush Garg)", url: "https://www.youtube.com/playlist?list=PLGqQkG5oHIn13uJmI7n0gO2xWjN5GqP0u", type: "course" }
        ]
      },
      {
        name: "Express Setup, Routing, Middleware",
        done: false,
        resources: [
          { title: "Express Crash Course (Traversy)", url: "https://www.youtube.com/watch?v=L72fhGm1tfE", type: "video" },
          { title: "Learn Express Middleware", url: "https://www.youtube.com/watch?v=lY6icfhap2o", type: "video" }
        ]
      },
      {
        name: "REST API Design — GET/POST/PUT/DELETE",
        done: false,
        resources: [
          { title: "REST API Crash Course", url: "https://www.youtube.com/watch?v=-MTSQjw5DrM", type: "video" }
        ]
      },
      {
        name: "Request Validation",
        done: false,
        resources: [
          { title: "Zod Tutorial (Web Dev Simplified)", url: "https://www.youtube.com/watch?v=L6sy6i7rcOA", type: "video" }
        ]
      },
      {
        name: "Error Handling Middleware",
        done: false,
        resources: [
          { title: "Express Error Handling", url: "https://www.youtube.com/watch?v=DyqVqaf1KoA", type: "video" }
        ]
      },
      {
        name: "Environment Variables (.env)",
        done: false,
        resources: [
          { title: "dotenv documentation", url: "https://www.npmjs.com/package/dotenv", type: "docs" }
        ]
      },
      {
        name: "MVC Folder Structure",
        done: false,
        resources: [
          { title: "Node.js MVC Pattern", url: "https://www.youtube.com/watch?v=DxejB2xQerw", type: "video" }
        ]
      },
      {
        name: "File Uploads (multer)",
        done: false,
        resources: [
          { title: "Multer File Upload (Traversy)", url: "https://www.youtube.com/watch?v=9Qzmri1WaaE", type: "video" }
        ]
      },
      {
        name: "Rate Limiting Basics",
        done: false,
        resources: [
          { title: "API Rate Limiting", url: "https://www.youtube.com/watch?v=mG0oP_2iOXY", type: "video" }
        ]
      }
    ]
  },

  // ── Phase 5 ──────────────────────────────────────────────
  {
    id: "auth-security",
    phase: 5,
    title: "Authentication & Security",
    icon: "🔐",
    color: "#ef4444",
    startDate: "2026-09-01",
    endDate: "2026-09-14",
    weeks: 2,
    description: "Implement secure authentication and protect against common vulnerabilities.",
    topics: [
      {
        name: "JWT — Access & Refresh Tokens",
        done: false,
        resources: [
          { title: "JWT Auth (Web Dev Simplified)", url: "https://www.youtube.com/watch?v=mbsmsi7l3r4", type: "video" }
        ]
      },
      {
        name: "bcrypt Password Hashing",
        done: false,
        resources: [
          { title: "Node.js Auth with bcrypt", url: "https://www.youtube.com/watch?v=Ud5xKCYQTjM", type: "video" }
        ]
      },
      {
        name: "Session-based Auth",
        done: false,
        resources: [
          { title: "Cookies vs Tokens (Fireship)", url: "https://www.youtube.com/watch?v=UBUNrFtufWo", type: "video" }
        ]
      },
      {
        name: "OAuth2 Basics (Google Login Concept)",
        done: false,
        resources: [
          { title: "OAuth 2.0 Explained", url: "https://www.youtube.com/watch?v=CPbvxxslDTU", type: "video" },
          { title: "Google OAuth in Node (Traversy)", url: "https://www.youtube.com/watch?v=QTHRWGn_sJw", type: "video" }
        ]
      },
      {
        name: "CORS",
        done: false,
        resources: [
          { title: "What is CORS? (Fireship)", url: "https://www.youtube.com/watch?v=4KHiSt0oLJ0", type: "video" }
        ]
      },
      {
        name: "Helmet.js & Security Headers",
        done: false,
        resources: [
          { title: "Helmet.js Docs", url: "https://helmetjs.github.io/", type: "docs" }
        ]
      },
      {
        name: "SQL Injection & XSS Basics",
        done: false,
        resources: [
          { title: "XSS Explained", url: "https://www.youtube.com/watch?v=L5l9lSnNMxg", type: "video" },
          { title: "SQL Injection Explained", url: "https://www.youtube.com/watch?v=ciNHn38eyRc", type: "video" }
        ]
      }
    ]
  },

  // ── Phase 6 ──────────────────────────────────────────────
  {
    id: "databases",
    phase: 6,
    title: "Databases — PostgreSQL + MongoDB",
    icon: "🗄️",
    color: "#8b5cf6",
    startDate: "2026-09-15",
    endDate: "2026-10-05",
    weeks: 3,
    description: "Master both SQL and NoSQL databases for production apps.",
    topics: [
      {
        name: "PostgreSQL — Tables, Relations, Foreign Keys, Indexes",
        done: false,
        resources: [
          { title: "PostgreSQL Tutorial (FreeCodeCamp)", url: "https://www.youtube.com/watch?v=qw--VYLpxG4", type: "course" },
          { title: "SQLBolt (Interactive)", url: "https://sqlbolt.com/", type: "interactive" }
        ]
      },
      {
        name: "ORM Basics — Prisma or Sequelize",
        done: false,
        resources: [
          { title: "Prisma Crash Course (Web Dev Simplified)", url: "https://www.youtube.com/watch?v=RebA5J-rlwg", type: "video" }
        ]
      },
      {
        name: "Complex SQL Queries from Backend",
        done: false,
        resources: [
          { title: "PostgreSQL joins explained", url: "https://www.youtube.com/watch?v=Yh4CrPh5EzE", type: "video" }
        ]
      },
      {
        name: "MongoDB — Collections, Documents, CRUD",
        done: false,
        resources: [
          { title: "MongoDB Crash Course (Traversy)", url: "https://www.youtube.com/watch?v=pWbMrx5rVBE", type: "video" },
          { title: "Net Ninja MongoDB Tutorial", url: "https://www.youtube.com/playlist?list=PL4cUxeGkcC9h77dJ-QJlwGlZlEE5ewCVt", type: "course" }
        ]
      },
      {
        name: "Mongoose ODM",
        done: false,
        resources: [
          { title: "Learn Mongoose In 15 Minutes", url: "https://www.youtube.com/watch?v=DZBGEVgL2eE", type: "video" }
        ]
      },
      {
        name: "When to Use SQL vs NoSQL",
        done: false,
        resources: [
          { title: "SQL vs NoSQL (Fireship)", url: "https://www.youtube.com/watch?v=ZS_kXvOeQ5Y", type: "video" }
        ]
      },
      {
        name: "Connection Pooling",
        done: false,
        resources: [
          { title: "Hussein Nasser Database Pooling", url: "https://www.youtube.com/watch?v=8qTkaqPpx1w", type: "video" }
        ]
      }
    ]
  },

  // ── Phase 7 ──────────────────────────────────────────────
  {
    id: "redis",
    phase: 7,
    title: "Redis Basics",
    icon: "🔴",
    color: "#dc2626",
    startDate: "2026-10-06",
    endDate: "2026-10-12",
    weeks: 1,
    description: "Learn in-memory data stores for caching and session management.",
    topics: [
      {
        name: "What Redis Is and Why",
        done: false,
        resources: [
          { title: "Redis in 100 Seconds (Fireship)", url: "https://www.youtube.com/watch?v=G1rOthIU-uo", type: "video" }
        ]
      },
      {
        name: "Key-Value Store Basics",
        done: false,
        resources: [
          { title: "Redis Crash Course (Traversy)", url: "https://www.youtube.com/watch?v=jgpVdJB2sKQ", type: "video" }
        ]
      },
      {
        name: "TTL (Time to Live)",
        done: false,
        resources: [
          { title: "Redis EXPIRE documentation", url: "https://redis.io/commands/expire/", type: "docs" }
        ]
      },
      {
        name: "Caching API Responses",
        done: false,
        resources: [
          { title: "Node.js Redis Caching Tutorial", url: "https://www.youtube.com/watch?v=oaJq1mQ3dFI", type: "video" }
        ]
      },
      {
        name: "Session Storage with Redis",
        done: false,
        resources: [
          { title: "Redis Session Store", url: "https://www.youtube.com/watch?v=1bXkEIfG0yA", type: "video" }
        ]
      },
      {
        name: "Rate Limiting with Redis",
        done: false,
        resources: [
          { title: "Rate Limiting (Hussein Nasser)", url: "https://www.youtube.com/watch?v=FU4WlwfS3G0", type: "video" }
        ]
      }
    ]
  },

  // ── Phase 8 ──────────────────────────────────────────────
  {
    id: "deployment",
    phase: 8,
    title: "Deployment & DevOps Basics",
    icon: "🚀",
    color: "#0ea5e9",
    startDate: "2026-10-13",
    endDate: "2026-10-26",
    weeks: 2,
    description: "Ship your apps to production with modern DevOps practices.",
    topics: [
      {
        name: "Docker — Dockerfile, docker-compose",
        done: false,
        resources: [
          { title: "Docker in 100 Seconds (Fireship)", url: "https://www.youtube.com/watch?v=Gjnup-PuquQ", type: "video" },
          { title: "Docker Tutorial (TechWorld with Nana)", url: "https://www.youtube.com/watch?v=3c-iBn73dDE", type: "course" }
        ]
      },
      {
        name: "Deploy Backend on Railway or Render",
        done: false,
        resources: [
          { title: "Deploying Node.js to Render", url: "https://www.youtube.com/watch?v=1vJv1iH2Jro", type: "video" }
        ]
      },
      {
        name: "Deploy Frontend on Vercel or Netlify",
        done: false,
        resources: [
          { title: "Deploy React to Vercel", url: "https://vercel.com/docs/getting-started-with-vercel", type: "docs" }
        ]
      },
      {
        name: "Environment Variables in Production",
        done: false,
        resources: [
          { title: "Managing Secrets", url: "https://12factor.net/config", type: "article" }
        ]
      },
      {
        name: "CI/CD Basics — GitHub Actions",
        done: false,
        resources: [
          { title: "GitHub Actions Tutorial (TechWorld Nana)", url: "https://www.youtube.com/watch?v=R8_veQiYBjI", type: "video" }
        ]
      },
      {
        name: "Domain & HTTPS Setup Basics",
        done: false,
        resources: [
          { title: "How DNS Works", url: "https://www.youtube.com/watch?v=mpQZVYPuDGU", type: "video" }
        ]
      }
    ]
  },

  // ── Phase 9 ──────────────────────────────────────────────
  {
    id: "project-1",
    phase: 9,
    title: "Full Stack Project 1 — CRUD App",
    icon: "📋",
    color: "#14b8a6",
    startDate: "2026-10-27",
    endDate: "2026-11-09",
    weeks: 2,
    description: "Build & deploy a complete CRUD application end to end.",
    topics: [
      {
        name: "Build a Complete Task Manager or Expense Tracker",
        done: false,
        resources: [
          { title: "PERN Stack Tutorial (FreeCodeCamp)", url: "https://www.youtube.com/watch?v=ldYcgPKEZC8", type: "video" }
        ]
      },
      {
        name: "React Frontend + Node Backend + PostgreSQL",
        done: false,
        resources: []
      },
      {
        name: "JWT Auth, CRUD Operations, Deployed Live",
        done: false,
        resources: []
      },
      {
        name: "Clean README with Screenshots and Live Link",
        done: false,
        resources: []
      }
    ]
  },

  // ── Phase 10 ─────────────────────────────────────────────
  {
    id: "project-2",
    phase: 10,
    title: "Full Stack Project 2 — Product-Thinking App",
    icon: "💡",
    color: "#f59e0b",
    startDate: "2026-11-10",
    endDate: "2026-11-30",
    weeks: 3,
    description: "Build a product that solves a real problem and showcase product thinking.",
    topics: [
      {
        name: "Build Something That Solves a Real Problem",
        done: false,
        resources: []
      },
      {
        name: "Features: Auth, Real DB, Third-party API, Deployed",
        done: false,
        resources: []
      },
      {
        name: "Ideas: Job Tracker, Campus Marketplace, Study Group Finder",
        done: false,
        resources: []
      },
      {
        name: "Product README — Problem, Solution, Tech Stack, Demo",
        done: false,
        resources: []
      }
    ]
  },

  // ── Phase 11 ─────────────────────────────────────────────
  {
    id: "typescript",
    phase: 11,
    title: "TypeScript",
    icon: "🔷",
    color: "#3b82f6",
    startDate: "2026-12-01",
    endDate: "2026-12-14",
    weeks: 2,
    description: "Add type safety to your JavaScript with TypeScript.",
    topics: [
      {
        name: "Types vs Interfaces",
        done: false,
        resources: [
          { title: "Types vs Interfaces (Matt Pocock)", url: "https://www.youtube.com/watch?v=Idf0zh9f3qQ", type: "video" },
          { title: "TS Tutorial (Net Ninja)", url: "https://www.youtube.com/playlist?list=PL4cUxeGkcC9gUgr39Q_yD6v-bSyMwKPUI", type: "course" }
        ]
      },
      {
        name: "Generics",
        done: false,
        resources: [
          { title: "Generics Explained (Web Dev Simplified)", url: "https://www.youtube.com/watch?v=nViEqmEGTpQ", type: "video" }
        ]
      },
      {
        name: "Union & Intersection Types",
        done: false,
        resources: [
          { title: "Unions and Intersections Docs", url: "https://www.typescriptlang.org/docs/handbook/unions-and-intersections.html", type: "docs" }
        ]
      },
      {
        name: "Type Inference & Assertions",
        done: false,
        resources: [
          { title: "Type Assertions Docs", url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-assertions", type: "docs" }
        ]
      },
      {
        name: "tsconfig.json Setup",
        done: false,
        resources: [
          { title: "Understanding tsconfig (Matt Pocock)", url: "https://www.youtube.com/watch?v=d_kH0m70VEM", type: "video" }
        ]
      }
    ]
  },

  // ── Phase 12 ─────────────────────────────────────────────
  {
    id: "testing",
    phase: 12,
    title: "Testing (Unit + Integration)",
    icon: "🧪",
    color: "#a855f7",
    startDate: "2026-12-15",
    endDate: "2026-12-28",
    weeks: 2,
    description: "Write reliable tests for your applications.",
    topics: [
      {
        name: "Jest / Vitest Basics",
        done: false,
        resources: [
          { title: "Jest Crash Course (Web Dev Simplified)", url: "https://www.youtube.com/watch?v=FgnxcUQ5vho", type: "video" },
          { title: "Vitest Tutorial (Coding in Public)", url: "https://www.youtube.com/watch?v=7f-yKqUysik", type: "video" }
        ]
      },
      {
        name: "Unit Testing Pure Functions",
        done: false,
        resources: [
          { title: "Testing JavaScript (FreeCodeCamp)", url: "https://www.youtube.com/watch?v=Jv2uxzhPFl4", type: "video" }
        ]
      },
      {
        name: "Mocking with Jest",
        done: false,
        resources: [
          { title: "Jest Mocking", url: "https://jestjs.io/docs/mock-functions", type: "docs" }
        ]
      },
      {
        name: "API Integration Testing with Supertest",
        done: false,
        resources: [
          { title: "Testing APIs with Jest and Supertest", url: "https://www.youtube.com/watch?v=vIfk_2AAnzU", type: "video" }
        ]
      },
      {
        name: "Test Coverage Reports",
        done: false,
        resources: [
          { title: "Jest Coverage Options", url: "https://jestjs.io/docs/cli#--coverage", type: "docs" }
        ]
      }
    ]
  },

  // ── Phase 13 ─────────────────────────────────────────────
  {
    id: "websockets",
    phase: 13,
    title: "WebSockets & Real-time",
    icon: "🔌",
    color: "#10b981",
    startDate: "2026-12-29",
    endDate: "2027-01-04",
    weeks: 1,
    description: "Build real-time features with WebSockets.",
    topics: [
      {
        name: "HTTP vs WebSockets vs SSE",
        done: false,
        resources: [
          { title: "WebSockets vs SSE (Hussein Nasser)", url: "https://www.youtube.com/watch?v=vQ0pdBhcw_c", type: "video" }
        ]
      },
      {
        name: "Socket.io Basics",
        done: false,
        resources: [
          { title: "Socket.io Crash Course (Web Dev Simplified)", url: "https://www.youtube.com/watch?v=ZKEqqIO7n-k", type: "video" }
        ]
      },
      {
        name: "Rooms & Namespaces",
        done: false,
        resources: [
          { title: "Socket.io Rooms Tutorial", url: "https://socket.io/docs/v4/rooms/", type: "docs" }
        ]
      },
      {
        name: "Broadcasting Events",
        done: false,
        resources: [
          { title: "Socket.io Broadcasting", url: "https://socket.io/docs/v4/broadcasting-events/", type: "docs" }
        ]
      }
    ]
  },

  // ── Phase 14 ─────────────────────────────────────────────
  {
    id: "performance",
    phase: 14,
    title: "Performance & Observability",
    icon: "📊",
    color: "#f43f5e",
    startDate: "2027-01-05",
    endDate: "2027-01-11",
    weeks: 1,
    description: "Optimize and monitor production applications.",
    topics: [
      {
        name: "N+1 Query Problem in Databases",
        done: false,
        resources: [
          { title: "N+1 Problem Explained (Hussein Nasser)", url: "https://www.youtube.com/watch?v=A2PkuFpe_5I", type: "video" }
        ]
      },
      {
        name: "Structured Logging (Winston/Pino)",
        done: false,
        resources: [
          { title: "Pino Logger Setup", url: "https://getpino.io/", type: "docs" }
        ]
      },
      {
        name: "Error Tracking Basics (Sentry)",
        done: false,
        resources: [
          { title: "Setting up Sentry in Node", url: "https://docs.sentry.io/platforms/node/", type: "docs" }
        ]
      },
      {
        name: "Response Time Profiling",
        done: false,
        resources: [
          { title: "Node.js Performance Hooks", url: "https://nodejs.org/api/perf_hooks.html", type: "docs" }
        ]
      }
    ]
  },

  // ── Phase 15 ─────────────────────────────────────────────
  {
    id: "project-3",
    phase: 15,
    title: "Full Stack Project 3 — B2B Fire Inspection SaaS",
    icon: "🔥",
    color: "#e11d48",
    startDate: "2027-01-12",
    endDate: "2027-02-08",
    weeks: 4,
    description: "Capstone project — build a production-grade B2B SaaS application.",
    topics: [
      {
        name: "Build the MVP First Before Adding Advanced Features",
        done: false,
        resources: []
      },
      {
        name: "Build a Real-World B2B Workflow SaaS",
        done: false,
        resources: []
      },
      {
        name: "Complex PDF Generation & Reporting",
        done: false,
        resources: [
          { title: "Generate PDFs in Node (pdf-lib)", url: "https://pdf-lib.js.org/", type: "docs" }
        ]
      },
      {
        name: "Cloudinary Media Uploads and Management",
        done: false,
        resources: [
          { title: "Cloudinary Setup in Node", url: "https://cloudinary.com/documentation/node_integration", type: "docs" }
        ]
      },
      {
        name: "Role-based Admin & Technician Dashboards",
        done: false,
        resources: []
      },
      {
        name: "Document Architectural Decisions & Scaling",
        done: false,
        resources: []
      }
    ]
  }
];
