import { Db } from "mongodb";

const CATEGORIES_LIST = [
  { name: "Frontend", type: "developer", desc: "User interface design and client-side systems." },
  { name: "HTML", type: "languages", desc: "Hypertext Markup Language structure." },
  { name: "CSS", type: "languages", desc: "Cascading Style Sheets layouts and decoration." },
  { name: "JavaScript", type: "languages", desc: "Modern ECMAScript engines and client/server logic." },
  { name: "TypeScript", type: "languages", desc: "Static typing extension for JavaScript applications." },
  { name: "React", type: "developer", desc: "Component architecture and reconciliation algorithms." },
  { name: "Next.js", type: "developer", desc: "React Server Components and hybrid hydration systems." },
  { name: "Vue.js", type: "developer", desc: "Progressive JavaScript framework for user interfaces." },
  { name: "Angular", type: "developer", desc: "Enterprise-grade component framework and TypeScript logic." },
  { name: "jQuery", type: "languages", desc: "Legacy DOM manipulation helper." },
  { name: "Bootstrap 3", type: "languages", desc: "Grid system styles." },
  { name: "Bootstrap 5", type: "languages", desc: "Modern CSS responsive styling structures." },
  { name: "Tailwind CSS", type: "languages", desc: "Utility-first style framework." },
  { name: "Backend", type: "developer", desc: "Server systems, processing databases, and API development." },
  { name: "Node.js", type: "languages", desc: "V8 engine servers and backend runtimes." },
  { name: "Express.js", type: "developer", desc: "Minimalist server routing configurations." },
  { name: "PHP", type: "languages", desc: "Server-side scripting engine." },
  { name: "Java", type: "languages", desc: "Object-oriented backend virtual machine systems." },
  { name: "Python", type: "languages", desc: "General-purpose language, systems scripting, and AI models." },
  { name: "Go", type: "languages", desc: "High-concurrency compiled system architecture." },
  { name: "Rust", type: "languages", desc: "Memory-safe systems programming." },
  { name: "C", type: "languages", desc: "Low-level system logic." },
  { name: "C++", type: "languages", desc: "System/application OOP compiled architectures." },
  { name: "C#", type: "languages", desc: ".NET system scripting." },
  { name: "Databases", type: "developer", desc: "Data storage, indexing, transactions, and retrieval." },
  { name: "SQL", type: "languages", desc: "Structured Query Language standard." },
  { name: "MySQL", type: "languages", desc: "Relational database server." },
  { name: "PostgreSQL", type: "languages", desc: "Advanced open-source relational system." },
  { name: "MongoDB", type: "languages", desc: "NoSQL document storage." },
  { name: "Firebase", type: "developer", desc: "Serverless databases and real-time synchronization." },
  { name: "Cloud", type: "developer", desc: "Virtual compute systems and remote infrastructures." },
  { name: "AWS", type: "developer", desc: "Amazon Web Services infrastructure." },
  { name: "Azure", type: "developer", desc: "Microsoft Cloud platform." },
  { name: "Google Cloud", type: "developer", desc: "Google compute and database services." },
  { name: "Docker", type: "developer", desc: "Container virtualization and image layers." },
  { name: "Kubernetes", type: "developer", desc: "Container orchestration systems." },
  { name: "DevOps", type: "developer", desc: "Continuous integration, builds, and delivery pipelines." },
  { name: "Artificial Intelligence", type: "developer", desc: "General models, reasoning algorithms, and heuristics." },
  { name: "Machine Learning", type: "developer", desc: "Mathematical regression, classification, and neural training." },
  { name: "Deep Learning", type: "developer", desc: "Neural networks with multi-layer parameter optimization." },
  { name: "Prompt Engineering", type: "developer", desc: "Context modeling and constraint validation for LLM responses." },
  { name: "Data Analytics", type: "developer", desc: "Interpreting database metrics and reporting visual insights." },
  { name: "Data Science", type: "developer", desc: "Statistical extraction, modeling, and processing pipelines." },
  { name: "Cybersecurity", type: "developer", desc: "Securing networks, OWASP analysis, and cryptography validation." },
  { name: "Git", type: "languages", desc: "Distributed version control systems." },
  { name: "GitHub", type: "developer", desc: "Collaboration pipelines and remote version hosting." },
  { name: "Linux", type: "languages", desc: "Kernel systems, file permissions, and bash terminal processes." },
  { name: "System Design", type: "developer", desc: "Structuring load balancers, caching layers, and database scaling." },
  { name: "REST API", type: "developer", desc: "HTTP standard CRUD payloads routing." },
  { name: "GraphQL", type: "developer", desc: "Flexible single-endpoint query structures." },
  { name: "Algorithms", type: "developer", desc: "Mathematical process scaling and logic complexities." },
  { name: "Data Structures", type: "developer", desc: "Memory layouts: lists, trees, stacks, hashes, and graphs." },
  { name: "Operating System", type: "developer", desc: "Threads processing, memory allocation, and kernel scheduling." },
  { name: "Computer Networks", type: "developer", desc: "IP routing, TCP/UDP protocols, DNS, and socket management." },
  { name: "Object Oriented Programming", type: "developer", desc: "Encapsulation, inheritance, polymorphism, and abstraction." }
];

const DEFAULT_ASSESSMENTS = [
  {
    slug: "html-css",
    title: "HTML & CSS Specialist Certificate",
    category: "HTML",
    difficulty: "All Levels",
    duration: 1200,
    passingMarks: 70,
    xpReward: 250,
    badgeReward: "first-cert",
    published: true,
    comingSoon: false,
    description: "Validate your expertise in responsive layouts, Flexbox, CSS Grid, media queries, and typography.",
    mcqCount: 10,
    attemptsAllowed: 3,
    retryDelay: 24,
    randomQuestions: true,
    randomOptions: true,
    negativeMarking: false,
    autoSubmit: true,
    fullscreenRequired: true,
    copyProtection: true,
    tabSwitchLimit: 3
  },
  {
    slug: "js-dev",
    title: "JavaScript Developer Certificate",
    category: "JavaScript",
    difficulty: "Intermediate",
    duration: 1500,
    passingMarks: 70,
    xpReward: 250,
    badgeReward: "js-badge",
    published: true,
    comingSoon: false,
    description: "Prove deep knowledge of modern ES6+, async/await, closures, scoping, DOM manipulation, and promises.",
    mcqCount: 10,
    attemptsAllowed: 3,
    retryDelay: 24,
    randomQuestions: true,
    randomOptions: true,
    negativeMarking: false,
    autoSubmit: true,
    fullscreenRequired: true,
    copyProtection: true,
    tabSwitchLimit: 3
  },
  {
    slug: "py-systems",
    title: "Advanced Python Developer Certificate",
    category: "Python",
    difficulty: "Advanced",
    duration: 1800,
    passingMarks: 75,
    xpReward: 250,
    badgeReward: "py-expert",
    published: true,
    comingSoon: false,
    description: "Tests concurrency, memory optimization, decorators, garbage collection, and the asyncio event loop.",
    mcqCount: 10,
    attemptsAllowed: 3,
    retryDelay: 24,
    randomQuestions: true,
    randomOptions: true,
    negativeMarking: false,
    autoSubmit: true,
    fullscreenRequired: true,
    copyProtection: true,
    tabSwitchLimit: 3
  },
  {
    slug: "ai-ml",
    title: "AI & Machine Learning Specialist",
    category: "Machine Learning",
    difficulty: "Advanced",
    duration: 1800,
    passingMarks: 75,
    xpReward: 250,
    badgeReward: "ai-master",
    published: true,
    comingSoon: false,
    description: "Show expertise in deep learning model setup, neural network layers, transformers, and LLM tuning.",
    mcqCount: 10,
    attemptsAllowed: 3,
    retryDelay: 24,
    randomQuestions: true,
    randomOptions: true,
    negativeMarking: false,
    autoSubmit: true,
    fullscreenRequired: true,
    copyProtection: true,
    tabSwitchLimit: 3
  },
  {
    slug: "cyber-sec",
    title: "Cyber Security Analyst Certificate",
    category: "Cybersecurity",
    difficulty: "Advanced",
    duration: 2100,
    passingMarks: 75,
    xpReward: 250,
    badgeReward: "sec-badge",
    published: true,
    comingSoon: false,
    description: "Prove your knowledge of OWASP Web Top 10, penetration testing, SSL/TLS, secure headers, and cryptography.",
    mcqCount: 10,
    attemptsAllowed: 3,
    retryDelay: 24,
    randomQuestions: true,
    randomOptions: true,
    negativeMarking: false,
    autoSubmit: true,
    fullscreenRequired: true,
    copyProtection: true,
    tabSwitchLimit: 3
  },
  {
    slug: "k8s-cloud",
    title: "Kubernetes Systems Certificate",
    category: "Kubernetes",
    difficulty: "Intermediate",
    duration: 1500,
    passingMarks: 70,
    xpReward: 250,
    badgeReward: "k8s-badge",
    published: false,
    comingSoon: true,
    description: "Validates cluster orchestration, pod networking, docker namespaces, and YAML configurations.",
    mcqCount: 0,
    attemptsAllowed: 3,
    retryDelay: 24,
    randomQuestions: true,
    randomOptions: true,
    negativeMarking: false,
    autoSubmit: true,
    fullscreenRequired: true,
    copyProtection: true,
    tabSwitchLimit: 3
  },
  {
    slug: "frontend-path",
    title: "Frontend Developer Career Path",
    category: "Frontend",
    difficulty: "All Levels",
    duration: 2400,
    passingMarks: 75,
    xpReward: 350,
    badgeReward: "frontend-master",
    published: true,
    comingSoon: false,
    description: "Our premier developer track validation. Covers React Fiber reconciliation, Next.js hydration, and state management.",
    mcqCount: 10,
    attemptsAllowed: 3,
    retryDelay: 24,
    randomQuestions: true,
    randomOptions: true,
    negativeMarking: false,
    autoSubmit: true,
    fullscreenRequired: true,
    copyProtection: true,
    tabSwitchLimit: 3
  },
  {
    slug: "backend-path",
    title: "Backend Developer Career Path",
    category: "Backend",
    difficulty: "Advanced",
    duration: 2700,
    passingMarks: 75,
    xpReward: 350,
    badgeReward: "backend-master",
    published: false,
    comingSoon: true,
    description: "Proves relational database modeling, indexing, systems design, load balancing, API routing, and security.",
    mcqCount: 0,
    attemptsAllowed: 3,
    retryDelay: 24,
    randomQuestions: true,
    randomOptions: true,
    negativeMarking: false,
    autoSubmit: true,
    fullscreenRequired: true,
    copyProtection: true,
    tabSwitchLimit: 3
  },
  {
    slug: "ui-ux-path",
    title: "UI/UX Product Designer Certificate",
    category: "Object Oriented Programming",
    difficulty: "All Levels",
    duration: 1800,
    passingMarks: 70,
    xpReward: 250,
    badgeReward: "designer-badge",
    published: false,
    comingSoon: true,
    description: "Validate layout geometry, user journey design, wireframing, color theory hierarchies, and responsive grids.",
    mcqCount: 0,
    attemptsAllowed: 3,
    retryDelay: 24,
    randomQuestions: true,
    randomOptions: true,
    negativeMarking: false,
    autoSubmit: true,
    fullscreenRequired: true,
    copyProtection: true,
    tabSwitchLimit: 3
  }
];

const QUESTIONS_BANK = [
  // HTML-CSS MCQ Questions
  { id: "html_q1", assessmentSlug: "html-css", category: "HTML", type: "single-choice", prompt: "Which HTML5 semantic tag is most appropriate for a standalone piece of content that could be distributed independently?", options: ["<section>", "<article>", "<aside>", "<main>"], correctAnswer: "<article>", difficulty: "easy", enabled: true, weight: 1 },
  { id: "html_q2", assessmentSlug: "html-css", category: "CSS", type: "single-choice", prompt: "What is the key difference between CSS Flexbox and CSS Grid?", options: ["Flexbox is two-dimensional while Grid is one-dimensional", "Flexbox is one-dimensional while Grid is two-dimensional", "Flexbox is only for mobile layouts while Grid is only for desktop", "Grid does not support absolute child positioning"], correctAnswer: "Flexbox is one-dimensional while Grid is two-dimensional", difficulty: "medium", enabled: true, weight: 1 },
  { id: "html_q3", assessmentSlug: "html-css", category: "HTML", type: "true-false", prompt: "The 'alt' attribute on the <img> tag is required for valid HTML5 W3C specification.", options: ["True", "False"], correctAnswer: "True", difficulty: "easy", enabled: true, weight: 1 },
  { id: "html_q4", assessmentSlug: "html-css", category: "CSS", type: "single-choice", prompt: "Which CSS property controls the layout ordering of flex items without changing the source HTML?", options: ["flex-index", "z-index", "order", "flex-flow"], correctAnswer: "order", difficulty: "easy", enabled: true, weight: 1 },
  { id: "html_q5", assessmentSlug: "html-css", category: "CSS", type: "fill-in-blank", prompt: "What CSS display property value makes an element block-level and formats its children using flexbox?", options: ["flex", "inline-flex", "block-flex", "grid-flex"], correctAnswer: "flex", difficulty: "easy", enabled: true, weight: 1 },
  { id: "html_q6", assessmentSlug: "html-css", category: "CSS", type: "single-choice", prompt: "Which CSS selector targets elements with both class 'btn' and class 'primary'?", options: [".btn .primary", ".btn, .primary", ".btn.primary", "#btn.primary"], correctAnswer: ".btn.primary", difficulty: "easy", enabled: true, weight: 1 },
  { id: "html_q7", assessmentSlug: "html-css", category: "CSS", type: "true-false", prompt: "CSS Custom Properties (variables) cascade and inherit like other CSS properties.", options: ["True", "False"], correctAnswer: "True", difficulty: "medium", enabled: true, weight: 1 },
  { id: "html_q8", assessmentSlug: "html-css", category: "CSS", type: "single-choice", prompt: "What is the purpose of the CSS 'will-change' property?", options: ["It forces GPU compositing for animated properties to improve rendering performance", "It declares which CSS properties will be animated next frame", "It prevents layout shifts during transitions", "It enables hardware acceleration globally on the element"], correctAnswer: "It forces GPU compositing for animated properties to improve rendering performance", difficulty: "hard", enabled: true, weight: 1 },
  { id: "html_q9", assessmentSlug: "html-css", category: "CSS", type: "single-choice", prompt: "In CSS Grid, what does 'fr' unit stand for?", options: ["Fraction of remaining space", "Fixed ratio", "Frame reference", "Flexible row"], correctAnswer: "Fraction of remaining space", difficulty: "medium", enabled: true, weight: 1 },
  { id: "html_q10", assessmentSlug: "html-css", category: "HTML", type: "fill-in-blank", prompt: "Which HTML element creates a drop-down list for user selection in forms?", options: ["<input>", "<datalist>", "<select>", "<dropdown>"], correctAnswer: "<select>", difficulty: "easy", enabled: true, weight: 1 },
  
  // HTML-CSS Written Questions (Part 2)
  { id: "html_w1", assessmentSlug: "html-css", category: "CSS", type: "written", prompt: "Explain the CSS Box Model and how applying 'box-sizing: border-box' alters elements layout size calculations.", options: [], correctAnswer: "padding border box-sizing content margin width", difficulty: "medium", enabled: true, weight: 2 },
  { id: "html_w2", assessmentSlug: "html-css", category: "HTML", type: "written", prompt: "Describe the benefits of semantic HTML elements for web accessibility (ARIA) and search engine crawling optimization.", options: [], correctAnswer: "accessibility SEO screen reader semantics main header article", difficulty: "medium", enabled: true, weight: 2 },

  // JS MCQ Questions
  { id: "js_q1", assessmentSlug: "js-dev", category: "JavaScript", type: "single-choice", prompt: "What will 'typeof NaN' evaluate to in JavaScript?", options: ["'nan'", "'undefined'", "'number'", "'object'"], correctAnswer: "'number'", difficulty: "easy", enabled: true, weight: 1 },
  { id: "js_q2", assessmentSlug: "js-dev", category: "JavaScript", type: "single-choice", prompt: "What is the purpose of the event loop in the V8 JavaScript engine?", options: ["To compile JavaScript into machine bytecode", "To orchestrate non-blocking asynchronous call stack execution", "To handle multi-threaded parallel memory sweeps", "To prevent variable hoisting in local closures"], correctAnswer: "To orchestrate non-blocking asynchronous call stack execution", difficulty: "medium", enabled: true, weight: 1 },
  { id: "js_q3", assessmentSlug: "js-dev", category: "JavaScript", type: "true-false", prompt: "Arrow functions do not have their own 'arguments' object or 'this' binding.", options: ["True", "False"], correctAnswer: "True", difficulty: "easy", enabled: true, weight: 1 },
  { id: "js_q4", assessmentSlug: "js-dev", category: "JavaScript", type: "single-choice", prompt: "Which method creates a new array with all elements that pass the provided test function?", options: ["Array.prototype.map()", "Array.prototype.find()", "Array.prototype.filter()", "Array.prototype.every()"], correctAnswer: "Array.prototype.filter()", difficulty: "easy", enabled: true, weight: 1 },
  { id: "js_q5", assessmentSlug: "js-dev", category: "JavaScript", type: "fill-in-blank", prompt: "Which keyword declares a block-scoped local variable that cannot be reassigned?", options: ["var", "let", "const", "local"], correctAnswer: "const", difficulty: "easy", enabled: true, weight: 1 },
  { id: "js_q6", assessmentSlug: "js-dev", category: "JavaScript", type: "single-choice", prompt: "What does Promise.allSettled() return compared to Promise.all()?", options: ["It returns only fulfilled promises, filtering out rejections", "It rejects immediately if any promise rejects", "It waits for all promises and returns their outcomes regardless of success or failure", "It resolves to the first promise that settles"], correctAnswer: "It waits for all promises and returns their outcomes regardless of success or failure", difficulty: "medium", enabled: true, weight: 1 },
  { id: "js_q7", assessmentSlug: "js-dev", category: "JavaScript", type: "true-false", prompt: "JavaScript's 'strict mode' prevents the use of undeclared variables.", options: ["True", "False"], correctAnswer: "True", difficulty: "easy", enabled: true, weight: 1 },
  { id: "js_q8", assessmentSlug: "js-dev", category: "JavaScript", type: "single-choice", prompt: "What is the output of: console.log(0.1 + 0.2 === 0.3)?", options: ["true", "false", "undefined", "TypeError"], correctAnswer: "false", difficulty: "medium", enabled: true, weight: 1 },
  { id: "js_q9", assessmentSlug: "js-dev", category: "JavaScript", type: "single-choice", prompt: "Which pattern is used to avoid callback hell and improve async code readability?", options: ["Observer Pattern", "Promise chaining / async-await", "Factory Pattern", "Singleton Pattern"], correctAnswer: "Promise chaining / async-await", difficulty: "easy", enabled: true, weight: 1 },
  { id: "js_q10", assessmentSlug: "js-dev", category: "JavaScript", type: "single-choice", prompt: "What does the 'closure' concept in JavaScript refer to?", options: ["A function that runs once and then removes itself", "A function that has access to variables from its outer scope even after that scope has returned", "A pattern for encapsulating modules using IIFE", "A way to close unused memory references"], correctAnswer: "A function that has access to variables from its outer scope even after that scope has returned", difficulty: "hard", enabled: true, weight: 1 },
  
  // JS Written Questions (Part 2)
  { id: "js_w1", assessmentSlug: "js-dev", category: "JavaScript", type: "written", prompt: "Describe lexical scoping and explain how a closures pattern function works to maintain variable access state.", options: [], correctAnswer: "scope lexical closure function state inner outer variable memory", difficulty: "medium", enabled: true, weight: 2 },
  { id: "js_w2", assessmentSlug: "js-dev", category: "JavaScript", type: "written", prompt: "Compare and contrast Promises, Callbacks, and async/await syntax patterns for handling asynchronous logic.", options: [], correctAnswer: "async await promise callback non-blocking queue stack resolve reject", difficulty: "medium", enabled: true, weight: 2 }
];

export async function seedDatabase(db: Db) {
  try {
    // Drop existing seed database collections to update with written questions
    await db.collection("categories").deleteMany({});
    await db.collection("assessments").deleteMany({});
    await db.collection("questions").deleteMany({});

    // Clone arrays to prevent in-place mutation of _id by the MongoDB driver in memory
    const categoriesToInsert = JSON.parse(JSON.stringify(CATEGORIES_LIST));
    const assessmentsToInsert = JSON.parse(JSON.stringify(DEFAULT_ASSESSMENTS));
    const questionsToInsert = JSON.parse(JSON.stringify(QUESTIONS_BANK));

    // 1. Seed Categories
    console.log("[SEED] Inserting 50+ categories...");
    await db.collection("categories").insertMany(categoriesToInsert);

    // 2. Seed Assessments
    console.log("[SEED] Inserting assessments...");
    await db.collection("assessments").insertMany(assessmentsToInsert);

    // 3. Seed Questions
    console.log("[SEED] Inserting questions...");
    await db.collection("questions").insertMany(questionsToInsert);
    console.log("[SEED] Completed seeding database successfully!");
  } catch (error) {
    console.error("[SEED] Error seeding database:", error);
  }
}
