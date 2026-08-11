import { Db } from "mongodb";

const CATEGORIES_LIST = [
  { name: "LANGUAGES & WEB", type: "languages", desc: "Programming languages and core web technology standards." },
  { name: "FRONTEND & UI", type: "developer", desc: "User interface libraries, responsive layout frameworks, and web design." },
  { name: "BACKEND & RUNTIME", type: "languages", desc: "Server runtimes, REST APIs, and backend architectures." },
  { name: "AI & DATA", type: "developer", desc: "Artificial intelligence models, machine learning, and data analytics." },
  { name: "SECURITY & TOOLS", type: "developer", desc: "Cybersecurity practices, version control, and developer workflows." }
];

const SKILLS_AND_CATEGORIES = [
  { skill: "HTML", category: "LANGUAGES & WEB" },
  { skill: "CSS", category: "LANGUAGES & WEB" },
  { skill: "JavaScript", category: "LANGUAGES & WEB" },
  { skill: "TypeScript", category: "LANGUAGES & WEB" },
  { skill: "Python", category: "LANGUAGES & WEB" },
  { skill: "Java", category: "LANGUAGES & WEB" },
  { skill: "C", category: "LANGUAGES & WEB" },
  { skill: "C++", category: "LANGUAGES & WEB" },
  { skill: "C#", category: "LANGUAGES & WEB" },
  { skill: "PHP", category: "LANGUAGES & WEB" },
  { skill: "SQL", category: "LANGUAGES & WEB" },
  { skill: "PostgreSQL", category: "LANGUAGES & WEB" },
  { skill: "React", category: "FRONTEND & UI" },
  { skill: "Bootstrap", category: "FRONTEND & UI" },
  { skill: "Node.js", category: "BACKEND & RUNTIME" },
  { skill: "Artificial Intelligence", category: "AI & DATA" },
  { skill: "Machine Learning", category: "AI & DATA" },
  { skill: "Data Analytics", category: "AI & DATA" },
  { skill: "Cybersecurity", category: "SECURITY & TOOLS" },
  { skill: "Git & GitHub", category: "SECURITY & TOOLS" }
];

const SKILL_DESCRIPTIONS: Record<string, { beginner: string; intermediate: string; advanced: string }> = {
  "HTML": {
    beginner: "Demonstrate your understanding of HTML structure, semantic elements, forms and fundamental web markup.",
    intermediate: "Validate your expertise in responsive structures, modern semantic layouts, SEO fundamentals, and clean HTML5 APIs.",
    advanced: "Prove mastery in HTML5 API integrations, accessibility standards (WCAG/ARIA), and optimized document architecture."
  },
  "CSS": {
    beginner: "Demonstrate basic CSS selectors, layouts using Flexbox, and core page styling properties.",
    intermediate: "Validate advanced CSS Grid layouts, media queries, animations, transitions, and responsive styling techniques.",
    advanced: "Prove mastery of CSS architectures (SASS/BEM), custom layout engines, performance tuning, and cross-browser styling."
  },
  "JavaScript": {
    beginner: "Demonstrate basic JavaScript syntax, variables, conditions, loops, simple functions, and DOM selection.",
    intermediate: "Validate asynchronous JavaScript (Promises/async-await), scope, hoisting, closures, and modern ES6+ paradigms.",
    advanced: "Prove deep knowledge of event loop internals, memory profiling, prototypes, concurrency models, and framework patterns."
  },
  "TypeScript": {
    beginner: "Demonstrate understanding of basic TypeScript types, interfaces, and compiler configurations.",
    intermediate: "Validate generics, union types, type guards, enums, type assertions, and decorators.",
    advanced: "Prove mastery of advanced type mapping, conditional typing, utility types, and typing complex codebases."
  },
  "Python": {
    beginner: "Demonstrate basic Python syntax, lists, dictionaries, loops, functions, and standard file operations.",
    intermediate: "Validate object-oriented python, decorators, generators, packaging, and handling exception flows.",
    advanced: "Prove advanced Python programming, optimization, and problem-solving skills."
  },
  "Java": {
    beginner: "Demonstrate basic Java syntax, control structures, basic classes, and object instantiation.",
    intermediate: "Validate object-oriented programming, inheritance, polymorphism, interfaces, collections, and exception handling.",
    advanced: "Prove mastery in multithreading, concurrency, Java Virtual Machine (JVM) tuning, and enterprise design patterns."
  },
  "C": {
    beginner: "Demonstrate basic C syntax, variables, functions, conditional blocks, and simple array processing.",
    intermediate: "Validate structures, pointers, memory allocation (malloc/free), and file I/O operations in C.",
    advanced: "Prove mastery in low-level memory optimizations, pointer manipulation, hardware interface design, and custom data structures."
  },
  "C++": {
    beginner: "Demonstrate basic C++ programming syntax, control statements, functions, and simple classes.",
    intermediate: "Validate object-oriented design in C++, templates, standard template library (STL), and standard pointer management.",
    advanced: "Prove mastery in low-level resource management (RAII), memory profiling, smart pointers, templates metaprogramming, and performance."
  },
  "C#": {
    beginner: "Demonstrate basic C# syntax, classes, loops, arrays, and basic object-oriented constructs.",
    intermediate: "Validate properties, inheritance, interfaces, LINQ queries, and basic asynchronous programming.",
    advanced: "Prove mastery in advanced multithreading, .NET CLR architecture, memory management, garbage collection, and microservice setups."
  },
  "PHP": {
    beginner: "Demonstrate basic PHP script syntax, functions, superglobals, and simple form validation.",
    intermediate: "Validate object-oriented PHP, database connectivity (PDO), session management, and basic security checks.",
    advanced: "Prove mastery in modern PHP framework design, microservices, composer package publishing, and enterprise routing."
  },
  "SQL": {
    beginner: "Demonstrate basic SQL commands, SELECT queries, filters, sorting, and simple table joins.",
    intermediate: "Validate aggregate functions, GROUP BY, complex JOIN operations, subqueries, and table constraints.",
    advanced: "Prove mastery of database indexing, query optimization, CTEs, window functions, and transaction locks."
  },
  "PostgreSQL": {
    beginner: "Demonstrate PostgreSQL queries, basic table setup, data types, and simple queries.",
    intermediate: "Validate PostgreSQL JSONB operations, window functions, indexing, and complex trigger configurations.",
    advanced: "Prove mastery in PostgreSQL administration, replication, query planner profiling, and custom extension configurations."
  },
  "React": {
    beginner: "Demonstrate basic React JSX, components rendering, state management (useState), and props passing.",
    intermediate: "Validate React lifecycle, hooks (useEffect, useMemo, useCallback), context API, and routing.",
    advanced: "Prove mastery in React Fiber reconciliation, state management systems, performance optimization, and custom hook design."
  },
  "Bootstrap": {
    beginner: "Demonstrate Bootstrap layout utilities, container structures, and responsive grid layouts.",
    intermediate: "Validate styling Bootstrap components, custom navigationbars, modals, tabs, and form styles.",
    advanced: "Prove mastery of customizing Bootstrap source files with SASS, theme builders, and custom web designs."
  },
  "Node.js": {
    beginner: "Demonstrate Node.js basics, modular files structure, npm packages, and basic HTTP server setup.",
    intermediate: "Validate Express routing, REST APIs design, middleware configuration, and database connectivity.",
    advanced: "Prove mastery in stream processing, clusters/workers execution, event emitter extensions, and server architectures."
  },
  "Artificial Intelligence": {
    beginner: "Demonstrate core concepts of search algorithms, heuristic searches, and introductory machine reasoning.",
    intermediate: "Validate expert systems, logic programming, neural network basics, and simple AI model implementations.",
    advanced: "Prove mastery in deep learning model setup, neural network layers, transformers, and LLM tuning."
  },
  "Machine Learning": {
    beginner: "Demonstrate understanding of supervised/unsupervised learning concepts, features, and simple datasets.",
    intermediate: "Validate regression models, decision trees, support vector machines, and model evaluation metrics.",
    advanced: "Prove mastery in neural network tuning, feature engineering, custom training pipelines, and model deployment."
  },
  "Data Analytics": {
    beginner: "Demonstrate data extraction, spreadsheet functions, and basic charts generation.",
    intermediate: "Validate statistics concepts, pandas/numpy data handling, exploratory analysis, and dashboard visualization.",
    advanced: "Prove mastery in advanced modeling, forecasting algorithms, database metrics, and reporting visual insights."
  },
  "Cybersecurity": {
    beginner: "Demonstrate understanding of basic security principles, password hygiene, and cryptography concepts.",
    intermediate: "Validate secure networking protocols, firewalls setup, basic threat modeling, and OWASP Top 10 vulnerabilities.",
    advanced: "Prove mastery of cryptography implementation, penetration testing, security auditing, and forensic analysis."
  },
  "Git & GitHub": {
    beginner: "Demonstrate basic git commands: commit, push, pull, clone, and creating local branches.",
    intermediate: "Validate resolving merge conflicts, branch merging, rebasing, pull requests workflow, and GitHub Pages.",
    advanced: "Prove mastery in Git hooks, advanced cherry-picking, repository auditing, workflow automation, and GitHub Actions."
  }
};

// Generate 60 certificates (20 skills * 3 levels)
function generateCertificates() {
  const list: any[] = [];
  const levels = ["beginner", "intermediate", "advanced"] as const;

  for (const { skill, category } of SKILLS_AND_CATEGORIES) {
    for (const lvl of levels) {
      let slug = "";
      let name = "";
      const capitalizedLvl = lvl.charAt(0).toUpperCase() + lvl.slice(1);

      // Unique Slugs and Names
      if (skill === "C") {
        slug = `${lvl}-c-programming-skills`;
        name = `${capitalizedLvl} C Programming Skills Certificate`;
      } else if (skill === "C++") {
        slug = `${lvl}-c-plus-plus-programming-skills`;
        name = `${capitalizedLvl} C++ Programming Skills Certificate`;
      } else if (skill === "C#") {
        slug = `${lvl}-c-sharp-programming-skills`;
        name = `${capitalizedLvl} C# Programming Skills Certificate`;
      } else if (skill === "Node.js") {
        slug = `${lvl}-node-js-skills`;
        name = `${capitalizedLvl} Node.js Skills Certificate`;
      } else if (skill === "Git & GitHub") {
        slug = `${lvl}-git-github-skills`;
        name = `${capitalizedLvl} Git & GitHub Skills Certificate`;
      } else {
        const skillSlug = skill.toLowerCase().replace(/[^a-z0-9]+/g, "-");
        slug = `${lvl}-${skillSlug}-skills`;
        name = `${capitalizedLvl} ${skill} Skills Certificate`;
      }

      // Configuration per level
      let mcqRequired = 5;
      let writtenRequired = 5;
      let durationSeconds = 600; // 10 mins
      let durationMinutes = 10;

      if (lvl === "intermediate") {
        mcqRequired = 10;
        writtenRequired = 7;
        durationSeconds = 1500; // 25 mins
        durationMinutes = 25;
      } else if (lvl === "advanced") {
        mcqRequired = 15;
        writtenRequired = 10;
        durationSeconds = 2400; // 40 mins
        durationMinutes = 40;
      }

      const desc = SKILL_DESCRIPTIONS[skill]?.[lvl] || `Validate your ${lvl} proficiency in ${skill}.`;

      list.push({
        slug,
        title: name, // support both name and title
        name,
        skill,
        category,
        level: lvl, // lowercased
        difficulty: capitalizedLvl, // title case (e.g. Beginner)
        description: desc,
        mcqRequired,
        writtenRequired,
        durationSeconds,
        duration: durationSeconds, // Keep compatibility with existing code that reads duration
        durationMinutes,
        passingScore: 70,
        passingMarks: 70, // Keep compatibility
        isPublished: true,
        published: true, // Keep compatibility
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      });
    }
  }

  return list;
}

// Redirect questions from old slug to new ones for testability
const QUESTIONS_BANK = [
  // HTML MCQ Questions
  { id: "html_q1", assessmentSlug: "beginner-html-skills", category: "HTML", type: "single-choice", prompt: "Which HTML5 semantic tag is most appropriate for a standalone piece of content that could be distributed independently?", options: ["<section>", "<article>", "<aside>", "<main>"], correctAnswer: "<article>", difficulty: "easy", enabled: true, weight: 1 },
  { id: "html_q2", assessmentSlug: "beginner-html-skills", category: "CSS", type: "single-choice", prompt: "What is the key difference between CSS Flexbox and CSS Grid?", options: ["Flexbox is two-dimensional while Grid is one-dimensional", "Flexbox is one-dimensional while Grid is two-dimensional", "Flexbox is only for mobile layouts while Grid is only for desktop", "Grid does not support absolute child positioning"], correctAnswer: "Flexbox is one-dimensional while Grid is two-dimensional", difficulty: "medium", enabled: true, weight: 1 },
  { id: "html_q3", assessmentSlug: "beginner-html-skills", category: "HTML", type: "true-false", prompt: "The 'alt' attribute on the <img> tag is required for valid HTML5 W3C specification.", options: ["True", "False"], correctAnswer: "True", difficulty: "easy", enabled: true, weight: 1 },
  { id: "html_q4", assessmentSlug: "beginner-html-skills", category: "CSS", type: "single-choice", prompt: "Which CSS property controls the layout ordering of flex items without changing the source HTML?", options: ["flex-index", "z-index", "order", "flex-flow"], correctAnswer: "order", difficulty: "easy", enabled: true, weight: 1 },
  { id: "html_q5", assessmentSlug: "beginner-html-skills", category: "CSS", type: "fill-in-blank", prompt: "What CSS display property value makes an element block-level and formats its children using flexbox?", options: ["flex", "inline-flex", "block-flex", "grid-flex"], correctAnswer: "flex", difficulty: "easy", enabled: true, weight: 1 },
  { id: "html_q6", assessmentSlug: "beginner-html-skills", category: "CSS", type: "single-choice", prompt: "Which CSS selector targets elements with both class 'btn' and class 'primary'?", options: [".btn .primary", ".btn, .primary", ".btn.primary", "#btn.primary"], correctAnswer: ".btn.primary", difficulty: "easy", enabled: true, weight: 1 },
  { id: "html_q7", assessmentSlug: "beginner-html-skills", category: "CSS", type: "true-false", prompt: "CSS Custom Properties (variables) cascade and inherit like other CSS properties.", options: ["True", "False"], correctAnswer: "True", difficulty: "medium", enabled: true, weight: 1 },
  { id: "html_q8", assessmentSlug: "beginner-html-skills", category: "CSS", type: "single-choice", prompt: "What is the purpose of the CSS 'will-change' property?", options: ["It forces GPU compositing for animated properties to improve rendering performance", "It declares which CSS properties will be animated next frame", "It prevents layout shifts during transitions", "It enables hardware acceleration globally on the element"], correctAnswer: "It forces GPU compositing for animated properties to improve rendering performance", difficulty: "hard", enabled: true, weight: 1 },
  { id: "html_q9", assessmentSlug: "beginner-html-skills", category: "CSS", type: "single-choice", prompt: "In CSS Grid, what does 'fr' unit stand for?", options: ["Fraction of remaining space", "Fixed ratio", "Frame reference", "Flexible row"], correctAnswer: "Fraction of remaining space", difficulty: "medium", enabled: true, weight: 1 },
  { id: "html_q10", assessmentSlug: "beginner-html-skills", category: "HTML", type: "fill-in-blank", prompt: "Which HTML element creates a drop-down list for user selection in forms?", options: ["<input>", "<datalist>", "<select>", "<dropdown>"], correctAnswer: "<select>", difficulty: "easy", enabled: true, weight: 1 },
  
  // HTML Written Questions
  { id: "html_w1", assessmentSlug: "beginner-html-skills", category: "CSS", type: "written", prompt: "Explain the CSS Box Model and how applying 'box-sizing: border-box' alters elements layout size calculations.", options: [], correctAnswer: "padding border box-sizing content margin width", difficulty: "medium", enabled: true, weight: 2 },
  { id: "html_w2", assessmentSlug: "beginner-html-skills", category: "HTML", type: "written", prompt: "Describe the benefits of semantic HTML elements for web accessibility (ARIA) and search engine crawling optimization.", options: [], correctAnswer: "accessibility SEO screen reader semantics main header article", difficulty: "medium", enabled: true, weight: 2 },

  // JavaScript MCQ Questions
  { id: "js_q1", assessmentSlug: "intermediate-javascript-skills", category: "JavaScript", type: "single-choice", prompt: "What will 'typeof NaN' evaluate to in JavaScript?", options: ["'nan'", "'undefined'", "'number'", "'object'"], correctAnswer: "'number'", difficulty: "easy", enabled: true, weight: 1 },
  { id: "js_q2", assessmentSlug: "intermediate-javascript-skills", category: "JavaScript", type: "single-choice", prompt: "What is the purpose of the event loop in the V8 JavaScript engine?", options: ["To orchestrate non-blocking asynchronous call stack execution", "To compile JavaScript into machine bytecode", "To handle multi-threaded parallel memory sweeps", "To prevent variable hoisting in local closures"], correctAnswer: "To orchestrate non-blocking asynchronous call stack execution", difficulty: "medium", enabled: true, weight: 1 },
  { id: "js_q3", assessmentSlug: "intermediate-javascript-skills", category: "JavaScript", type: "true-false", prompt: "Arrow functions do not have their own 'arguments' object or 'this' binding.", options: ["True", "False"], correctAnswer: "True", difficulty: "easy", enabled: true, weight: 1 },
  { id: "js_q4", assessmentSlug: "intermediate-javascript-skills", category: "JavaScript", type: "single-choice", prompt: "Which method creates a new array with all elements that pass the provided test function?", options: ["Array.prototype.map()", "Array.prototype.find()", "Array.prototype.filter()", "Array.prototype.every()"], correctAnswer: "Array.prototype.filter()", difficulty: "easy", enabled: true, weight: 1 },
  { id: "js_q5", assessmentSlug: "intermediate-javascript-skills", category: "JavaScript", type: "fill-in-blank", prompt: "Which keyword declares a block-scoped local variable that cannot be reassigned?", options: ["var", "let", "const", "local"], correctAnswer: "const", difficulty: "easy", enabled: true, weight: 1 },
  { id: "js_q6", assessmentSlug: "intermediate-javascript-skills", category: "JavaScript", type: "single-choice", prompt: "What does Promise.allSettled() return compared to Promise.all()?", options: ["It returns only fulfilled promises, filtering out rejections", "It rejects immediately if any promise rejects", "It waits for all promises and returns their outcomes regardless of success or failure", "It resolves to the first promise that settles"], correctAnswer: "It waits for all promises and returns their outcomes regardless of success or failure", difficulty: "medium", enabled: true, weight: 1 },
  { id: "js_q7", assessmentSlug: "intermediate-javascript-skills", category: "JavaScript", type: "true-false", prompt: "JavaScript's 'strict mode' prevents the use of undeclared variables.", options: ["True", "False"], correctAnswer: "True", difficulty: "easy", enabled: true, weight: 1 },
  { id: "js_q8", assessmentSlug: "intermediate-javascript-skills", category: "JavaScript", type: "single-choice", prompt: "What is the output of: console.log(0.1 + 0.2 === 0.3)?", options: ["true", "false", "undefined", "TypeError"], correctAnswer: "false", difficulty: "medium", enabled: true, weight: 1 },
  { id: "js_q9", assessmentSlug: "intermediate-javascript-skills", category: "JavaScript", type: "single-choice", prompt: "Which pattern is used to avoid callback hell and improve async code readability?", options: ["Observer Pattern", "Promise chaining / async-await", "Factory Pattern", "Singleton Pattern"], correctAnswer: "Promise chaining / async-await", difficulty: "easy", enabled: true, weight: 1 },
  { id: "js_q10", assessmentSlug: "intermediate-javascript-skills", category: "JavaScript", type: "single-choice", prompt: "What does the 'closure' concept in JavaScript refer to?", options: ["A function that runs once and then removes itself", "A function that has access to variables from its outer scope even after that scope has returned", "A pattern for encapsulating modules using IIFE", "A way to close unused memory references"], correctAnswer: "A function that has access to variables from its outer scope even after that scope has returned", difficulty: "hard", enabled: true, weight: 1 },
  
  // JavaScript Written Questions
  { id: "js_w1", assessmentSlug: "intermediate-javascript-skills", category: "JavaScript", type: "written", prompt: "Describe lexical scoping and explain how a closures pattern function works to maintain variable access state.", options: [], correctAnswer: "scope lexical closure function state inner outer variable memory", difficulty: "medium", enabled: true, weight: 2 },
  { id: "js_w2", assessmentSlug: "intermediate-javascript-skills", category: "JavaScript", type: "written", prompt: "Compare and contrast Promises, Callbacks, and async/await syntax patterns for handling asynchronous logic.", options: [], correctAnswer: "async await promise callback non-blocking queue stack resolve reject", difficulty: "medium", enabled: true, weight: 2 }
];

export async function seedDatabase(db: Db) {
  try {
    // 1. Idempotently Seed Categories
    console.log("[SEED] Seeding categories...");
    for (const cat of CATEGORIES_LIST) {
      await db.collection("categories").updateOne(
        { name: cat.name },
        { $set: cat },
        { upsert: true }
      );
    }

    // 2. Mark legacy certificates/assessments as archived instead of deleting them
    console.log("[SEED] Archiving legacy assessments...");
    const activeNewCerts = generateCertificates();
    const activeNewSlugs = activeNewCerts.map((c) => c.slug);

    await db.collection("assessments").updateMany(
      { slug: { $nin: activeNewSlugs } },
      {
        $set: {
          isActive: false,
          isPublished: false,
          published: false,
          comingSoon: false,
          status: "archived",
          updatedAt: new Date()
        }
      }
    );

    // 3. Upsert the 60 new certificate assessment programs
    console.log("[SEED] Inserting/updating 60 active certificates...");
    for (const cert of activeNewCerts) {
      // Find if it already exists to preserve custom modifications if any, or preserve createdAt
      const existing = await db.collection("assessments").findOne({ slug: cert.slug });
      if (existing) {
        // preserve createdAt
        cert.createdAt = existing.createdAt || new Date();
        cert.updatedAt = new Date();
        await db.collection("assessments").updateOne(
          { slug: cert.slug },
          { $set: cert }
        );
      } else {
        await db.collection("assessments").insertOne(cert);
      }
    }

    // 4. Seeding standard test questions (idempotent)
    console.log("[SEED] Seeding questions bank...");
    for (const q of QUESTIONS_BANK) {
      await db.collection("questions").updateOne(
        { id: q.id },
        { $set: q },
        { upsert: true }
      );
    }

    console.log("[SEED] Completed seeding database successfully!");
  } catch (error) {
    console.error("[SEED] Error seeding database:", error);
  }
}
