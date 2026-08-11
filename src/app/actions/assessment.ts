"use server";

import { connectToDatabase } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { ObjectId } from "mongodb";
import crypto from "crypto";
import { evaluateWrittenAnswer } from "@/lib/ai/evaluator";

// ─── Assessment Questions Database ──────────────────────────────────────────

const ASSESSMENT_QUESTIONS: Record<string, any[]> = {
  "html-css": [
    {
      id: "q1",
      type: "single-choice",
      prompt: "Which HTML5 semantic tag is most appropriate for a standalone piece of content that could be distributed independently?",
      options: ["<section>", "<article>", "<aside>", "<main>"],
      correctAnswer: "<article>",
    },
    {
      id: "q2",
      type: "single-choice",
      prompt: "What is the key difference between CSS Flexbox and CSS Grid?",
      options: [
        "Flexbox is two-dimensional while Grid is one-dimensional",
        "Flexbox is one-dimensional while Grid is two-dimensional",
        "Flexbox is only for mobile layouts while Grid is only for desktop",
        "Grid does not support absolute child positioning",
      ],
      correctAnswer: "Flexbox is one-dimensional while Grid is two-dimensional",
    },
    {
      id: "q3",
      type: "true-false",
      prompt: "The 'alt' attribute on the <img> tag is required for valid HTML5 W3C specification.",
      options: ["True", "False"],
      correctAnswer: "True",
    },
    {
      id: "q4",
      type: "single-choice",
      prompt: "Which CSS property controls the layout ordering of flex items without changing the source HTML?",
      options: ["flex-index", "z-index", "order", "flex-flow"],
      correctAnswer: "order",
    },
    {
      id: "q5",
      type: "fill-in-blank",
      prompt: "What CSS display property value makes an element block-level and formats its children using flexbox?",
      options: ["flex", "inline-flex", "block-flex", "grid-flex"],
      correctAnswer: "flex",
    },
    {
      id: "q6",
      type: "single-choice",
      prompt: "Which CSS selector targets elements with both class 'btn' and class 'primary'?",
      options: [".btn .primary", ".btn, .primary", ".btn.primary", "#btn.primary"],
      correctAnswer: ".btn.primary",
    },
    {
      id: "q7",
      type: "true-false",
      prompt: "CSS Custom Properties (variables) cascade and inherit like other CSS properties.",
      options: ["True", "False"],
      correctAnswer: "True",
    },
    {
      id: "q8",
      type: "single-choice",
      prompt: "What is the purpose of the CSS 'will-change' property?",
      options: [
        "It forces GPU compositing for animated properties to improve rendering performance",
        "It declares which CSS properties will be animated next frame",
        "It prevents layout shifts during transitions",
        "It enables hardware acceleration globally on the element",
      ],
      correctAnswer: "It forces GPU compositing for animated properties to improve rendering performance",
    },
    {
      id: "q9",
      type: "single-choice",
      prompt: "In CSS Grid, what does 'fr' unit stand for?",
      options: ["Fraction of remaining space", "Fixed ratio", "Frame reference", "Flexible row"],
      correctAnswer: "Fraction of remaining space",
    },
    {
      id: "q10",
      type: "fill-in-blank",
      prompt: "Which HTML element creates a drop-down list for user selection in forms?",
      options: ["<input>", "<datalist>", "<select>", "<dropdown>"],
      correctAnswer: "<select>",
    },
  ],
  "js-dev": [
    {
      id: "q1",
      type: "single-choice",
      prompt: "What will 'typeof NaN' evaluate to in JavaScript?",
      options: ["'nan'", "'undefined'", "'number'", "'object'"],
      correctAnswer: "'number'",
    },
    {
      id: "q2",
      type: "single-choice",
      prompt: "What is the purpose of the event loop in the V8 JavaScript engine?",
      options: [
        "To compile JavaScript into machine bytecode",
        "To orchestrate non-blocking asynchronous call stack execution",
        "To handle multi-threaded parallel memory sweeps",
        "To prevent variable hoisting in local closures",
      ],
      correctAnswer: "To orchestrate non-blocking asynchronous call stack execution",
    },
    {
      id: "q3",
      type: "true-false",
      prompt: "Arrow functions do not have their own 'arguments' object or 'this' binding.",
      options: ["True", "False"],
      correctAnswer: "True",
    },
    {
      id: "q4",
      type: "single-choice",
      prompt: "Which method creates a new array with all elements that pass the provided test function?",
      options: ["Array.prototype.map()", "Array.prototype.find()", "Array.prototype.filter()", "Array.prototype.every()"],
      correctAnswer: "Array.prototype.filter()",
    },
    {
      id: "q5",
      type: "fill-in-blank",
      prompt: "Which keyword declares a block-scoped local variable that cannot be reassigned?",
      options: ["var", "let", "const", "local"],
      correctAnswer: "const",
    },
    {
      id: "q6",
      type: "single-choice",
      prompt: "What does Promise.allSettled() return compared to Promise.all()?",
      options: [
        "It returns only fulfilled promises, filtering out rejections",
        "It rejects immediately if any promise rejects",
        "It waits for all promises and returns their outcomes regardless of success or failure",
        "It resolves to the first promise that settles",
      ],
      correctAnswer: "It waits for all promises and returns their outcomes regardless of success or failure",
    },
    {
      id: "q7",
      type: "true-false",
      prompt: "JavaScript's 'strict mode' prevents the use of undeclared variables.",
      options: ["True", "False"],
      correctAnswer: "True",
    },
    {
      id: "q8",
      type: "single-choice",
      prompt: "What is the output of: console.log(0.1 + 0.2 === 0.3)?",
      options: ["true", "false", "undefined", "TypeError"],
      correctAnswer: "false",
    },
    {
      id: "q9",
      type: "single-choice",
      prompt: "Which pattern is used to avoid callback hell and improve async code readability?",
      options: ["Observer Pattern", "Promise chaining / async-await", "Factory Pattern", "Singleton Pattern"],
      correctAnswer: "Promise chaining / async-await",
    },
    {
      id: "q10",
      type: "single-choice",
      prompt: "What does the 'closure' concept in JavaScript refer to?",
      options: [
        "A function that runs once and then removes itself",
        "A function that has access to variables from its outer scope even after that scope has returned",
        "A pattern for encapsulating modules using IIFE",
        "A way to close unused memory references",
      ],
      correctAnswer: "A function that has access to variables from its outer scope even after that scope has returned",
    },
  ],
  "py-systems": [
    {
      id: "q1",
      type: "single-choice",
      prompt: "What is the Global Interpreter Lock (GIL) in CPython?",
      options: [
        "A lock that prevents multiple threads from executing Python bytecode simultaneously",
        "A mechanism for locking global variables in multi-process apps",
        "A decorator that ensures only one instance of a class is created",
        "A system lock that prevents unauthorized module imports",
      ],
      correctAnswer: "A lock that prevents multiple threads from executing Python bytecode simultaneously",
    },
    {
      id: "q2",
      type: "single-choice",
      prompt: "What does the @property decorator do in Python?",
      options: [
        "Creates a class-level attribute shared across all instances",
        "Makes a method accessible as an attribute without calling it explicitly",
        "Marks a method as a static utility function",
        "Declares a read-only class attribute",
      ],
      correctAnswer: "Makes a method accessible as an attribute without calling it explicitly",
    },
    {
      id: "q3",
      type: "true-false",
      prompt: "Python generators are lazy — they compute values on demand rather than all at once.",
      options: ["True", "False"],
      correctAnswer: "True",
    },
    {
      id: "q4",
      type: "single-choice",
      prompt: "Which module provides tools for measuring Python code performance?",
      options: ["benchmarks", "cProfile", "debug", "timelog"],
      correctAnswer: "cProfile",
    },
    {
      id: "q5",
      type: "single-choice",
      prompt: "What is the key difference between multiprocessing and multithreading in Python?",
      options: [
        "Multiprocessing bypasses the GIL by using separate OS processes; multithreading is limited by the GIL for CPU-bound tasks",
        "Multithreading is always faster for CPU-bound operations than multiprocessing",
        "Multiprocessing uses the same memory space while multithreading uses separate memory",
        "Multithreading is Python 2 only; multiprocessing is Python 3 only",
      ],
      correctAnswer: "Multiprocessing bypasses the GIL by using separate OS processes; multithreading is limited by the GIL for CPU-bound tasks",
    },
    {
      id: "q6",
      type: "fill-in-blank",
      prompt: "Which Python keyword is used to define an asynchronous function?",
      options: ["yield", "async", "await", "coroutine"],
      correctAnswer: "async",
    },
    {
      id: "q7",
      type: "single-choice",
      prompt: "What does Python's __slots__ declaration do?",
      options: [
        "Limits the attributes a class can have, reducing memory overhead per instance",
        "Defines the order of method resolution in inheritance",
        "Declares class methods that should not be overridden",
        "Creates a thread-safe lock for class-level operations",
      ],
      correctAnswer: "Limits the attributes a class can have, reducing memory overhead per instance",
    },
    {
      id: "q8",
      type: "true-false",
      prompt: "asyncio.gather() can run multiple coroutines concurrently within a single thread.",
      options: ["True", "False"],
      correctAnswer: "True",
    },
    {
      id: "q9",
      type: "single-choice",
      prompt: "What is a context manager in Python used for?",
      options: [
        "Managing the scope of global variables",
        "Ensuring proper resource acquisition and release using with statement",
        "Controlling the execution order of async coroutines",
        "Providing thread-safe access to shared data",
      ],
      correctAnswer: "Ensuring proper resource acquisition and release using with statement",
    },
    {
      id: "q10",
      type: "single-choice",
      prompt: "Which Python data structure provides O(1) average-case lookup time?",
      options: ["List", "Tuple", "Dictionary", "Set (for membership check)"],
      correctAnswer: "Dictionary",
    },
  ],
  "ai-ml": [
    {
      id: "q1",
      type: "single-choice",
      prompt: "What is the purpose of the softmax activation function in neural network output layers?",
      options: [
        "To normalize raw output scores into a probability distribution that sums to 1",
        "To add non-linearity to hidden layer computations",
        "To prevent vanishing gradients during backpropagation",
        "To reduce the output range between -1 and 1",
      ],
      correctAnswer: "To normalize raw output scores into a probability distribution that sums to 1",
    },
    {
      id: "q2",
      type: "single-choice",
      prompt: "What problem does dropout regularization solve in deep learning?",
      options: [
        "It speeds up training by skipping redundant computations",
        "It prevents overfitting by randomly disabling neurons during training",
        "It normalizes activations to prevent gradient explosion",
        "It enables parallelization of matrix operations",
      ],
      correctAnswer: "It prevents overfitting by randomly disabling neurons during training",
    },
    {
      id: "q3",
      type: "true-false",
      prompt: "Transformers rely on self-attention mechanisms rather than recurrence or convolution.",
      options: ["True", "False"],
      correctAnswer: "True",
    },
    {
      id: "q4",
      type: "single-choice",
      prompt: "What does 'gradient descent' optimize in a machine learning model?",
      options: [
        "The learning rate parameter across training epochs",
        "The model's loss function by iteratively adjusting weights in the direction of steepest descent",
        "The hyperparameter space using Bayesian search",
        "The batch normalization parameters across layers",
      ],
      correctAnswer: "The model's loss function by iteratively adjusting weights in the direction of steepest descent",
    },
    {
      id: "q5",
      type: "single-choice",
      prompt: "What is transfer learning in the context of deep neural networks?",
      options: [
        "Transferring a trained model's weights to initialize training on a related task",
        "Moving model inference from GPU to CPU for production deployment",
        "Converting model parameters between different frameworks like PyTorch and TensorFlow",
        "Sharing gradient computations across distributed training nodes",
      ],
      correctAnswer: "Transferring a trained model's weights to initialize training on a related task",
    },
    {
      id: "q6",
      type: "fill-in-blank",
      prompt: "Which metric measures the proportion of actual positive instances that are correctly identified by the model?",
      options: ["Precision", "Recall", "F1 Score", "Accuracy"],
      correctAnswer: "Recall",
    },
    {
      id: "q7",
      type: "true-false",
      prompt: "Batch normalization normalizes the inputs of each layer to have zero mean and unit variance during training.",
      options: ["True", "False"],
      correctAnswer: "True",
    },
    {
      id: "q8",
      type: "single-choice",
      prompt: "What is the 'vanishing gradient problem' in deep learning?",
      options: [
        "When gradients become extremely small during backpropagation, preventing early layers from learning",
        "When the loss function reaches a local minimum and stops improving",
        "When the learning rate is too large and the model fails to converge",
        "When GPU memory is insufficient for the current batch size",
      ],
      correctAnswer: "When gradients become extremely small during backpropagation, preventing early layers from learning",
    },
    {
      id: "q9",
      type: "single-choice",
      prompt: "What distinguishes supervised learning from unsupervised learning?",
      options: [
        "Supervised learning uses labeled training data; unsupervised learning finds patterns in unlabeled data",
        "Supervised learning requires GPUs; unsupervised learning runs on CPUs",
        "Supervised learning is used only for classification tasks; unsupervised for regression",
        "Supervised learning trains models online; unsupervised trains in batches",
      ],
      correctAnswer: "Supervised learning uses labeled training data; unsupervised learning finds patterns in unlabeled data",
    },
    {
      id: "q10",
      type: "single-choice",
      prompt: "What is the primary function of the attention mechanism in transformer models?",
      options: [
        "To weight the relevance of each token relative to all other tokens in the sequence",
        "To focus only on the most recent tokens in a sequence",
        "To reduce the dimensionality of token embeddings",
        "To apply positional encoding to input embeddings",
      ],
      correctAnswer: "To weight the relevance of each token relative to all other tokens in the sequence",
    },
  ],
  "cyber-sec": [
    {
      id: "q1",
      type: "single-choice",
      prompt: "What is a SQL Injection attack?",
      options: [
        "Injecting malicious SQL queries via user input to manipulate a database",
        "A DDoS attack targeting SQL database servers",
        "Hijacking SQL queries via man-in-the-middle interception",
        "Exploiting SQL syntax errors to crash a server",
      ],
      correctAnswer: "Injecting malicious SQL queries via user input to manipulate a database",
    },
    {
      id: "q2",
      type: "single-choice",
      prompt: "What does HTTPS provide that HTTP does not?",
      options: [
        "Faster content delivery via compression",
        "Encrypted communication using TLS to protect data in transit",
        "Authentication of the user's browser identity",
        "Server-side caching of sensitive content",
      ],
      correctAnswer: "Encrypted communication using TLS to protect data in transit",
    },
    {
      id: "q3",
      type: "true-false",
      prompt: "Cross-Site Request Forgery (CSRF) attacks exploit the trust a server has in a logged-in user's browser.",
      options: ["True", "False"],
      correctAnswer: "True",
    },
    {
      id: "q4",
      type: "single-choice",
      prompt: "What is the purpose of Content Security Policy (CSP) headers?",
      options: [
        "To compress HTTP responses for faster delivery",
        "To restrict the sources from which a browser can load scripts, styles, and other resources",
        "To enforce HTTPS redirects on all HTTP requests",
        "To prevent search engines from indexing sensitive pages",
      ],
      correctAnswer: "To restrict the sources from which a browser can load scripts, styles, and other resources",
    },
    {
      id: "q5",
      type: "single-choice",
      prompt: "What distinguishes symmetric encryption from asymmetric encryption?",
      options: [
        "Symmetric encryption uses the same key for both encryption and decryption; asymmetric uses a public/private key pair",
        "Symmetric encryption is used for TLS while asymmetric is used for SSH",
        "Asymmetric encryption is faster but less secure than symmetric",
        "Symmetric encryption can only encrypt text while asymmetric encrypts binary data",
      ],
      correctAnswer: "Symmetric encryption uses the same key for both encryption and decryption; asymmetric uses a public/private key pair",
    },
    {
      id: "q6",
      type: "fill-in-blank",
      prompt: "Which HTTP security header instructs browsers to only access the site over HTTPS for a specified duration?",
      options: ["X-Frame-Options", "Strict-Transport-Security", "X-Content-Type-Options", "Referrer-Policy"],
      correctAnswer: "Strict-Transport-Security",
    },
    {
      id: "q7",
      type: "true-false",
      prompt: "Stored XSS attacks execute malicious scripts that are permanently saved on the target server.",
      options: ["True", "False"],
      correctAnswer: "True",
    },
    {
      id: "q8",
      type: "single-choice",
      prompt: "What is the principle of least privilege?",
      options: [
        "Users and systems should have only the minimum access required to perform their tasks",
        "All user accounts should share equal access permissions for simplicity",
        "Privileged accounts should be used for all administrative operations",
        "Access control should be enforced only for external network requests",
      ],
      correctAnswer: "Users and systems should have only the minimum access required to perform their tasks",
    },
    {
      id: "q9",
      type: "single-choice",
      prompt: "What does a penetration test aim to accomplish?",
      options: [
        "Simulate real-world attacks to identify security vulnerabilities before malicious actors do",
        "Stress-test server infrastructure under heavy load conditions",
        "Verify that all user accounts have strong password policies enforced",
        "Check compliance with GDPR and other data protection regulations",
      ],
      correctAnswer: "Simulate real-world attacks to identify security vulnerabilities before malicious actors do",
    },
    {
      id: "q10",
      type: "single-choice",
      prompt: "What is a rainbow table attack?",
      options: [
        "A precomputed table of hash values used to reverse-lookup plaintext passwords",
        "A brute-force attack that tries all possible password combinations",
        "A social engineering attack targeting color-blind users",
        "A timing attack on cryptographic hash function computations",
      ],
      correctAnswer: "A precomputed table of hash values used to reverse-lookup plaintext passwords",
    },
  ],
  "frontend-path": [
    {
      id: "q1",
      type: "single-choice",
      prompt: "What is React's reconciliation algorithm responsible for?",
      options: [
        "Efficiently updating the real DOM by comparing the virtual DOM tree with the previous snapshot",
        "Synchronizing React state across multiple browser tabs",
        "Managing the lifecycle of functional components during SSR",
        "Batching multiple setState calls into a single synchronous update",
      ],
      correctAnswer: "Efficiently updating the real DOM by comparing the virtual DOM tree with the previous snapshot",
    },
    {
      id: "q2",
      type: "single-choice",
      prompt: "What problem does React's useCallback hook solve?",
      options: [
        "It memoizes expensive computations to avoid recalculating on every render",
        "It memoizes function references to prevent unnecessary re-renders of child components",
        "It batches multiple state updates into one render cycle",
        "It defers non-critical rendering work for the next idle frame",
      ],
      correctAnswer: "It memoizes function references to prevent unnecessary re-renders of child components",
    },
    {
      id: "q3",
      type: "true-false",
      prompt: "Next.js App Router uses React Server Components by default, which can fetch data directly without useEffect.",
      options: ["True", "False"],
      correctAnswer: "True",
    },
    {
      id: "q4",
      type: "single-choice",
      prompt: "What is the Largest Contentful Paint (LCP) metric measuring?",
      options: [
        "The total blocking time caused by JavaScript execution",
        "The time it takes for the largest visible content element to render in the viewport",
        "The cumulative layout shift score during page load",
        "The time to first byte from the server response",
      ],
      correctAnswer: "The time it takes for the largest visible content element to render in the viewport",
    },
    {
      id: "q5",
      type: "single-choice",
      prompt: "What is code splitting in the context of frontend performance optimization?",
      options: [
        "Splitting CSS into multiple files to reduce render-blocking resources",
        "Dividing JavaScript bundles into smaller chunks loaded on demand",
        "Separating server-side and client-side rendering logic",
        "Breaking components into smaller sub-components for readability",
      ],
      correctAnswer: "Dividing JavaScript bundles into smaller chunks loaded on demand",
    },
    {
      id: "q6",
      type: "fill-in-blank",
      prompt: "Which React hook is used to run side effects after a component renders?",
      options: ["useState", "useEffect", "useMemo", "useRef"],
      correctAnswer: "useEffect",
    },
    {
      id: "q7",
      type: "true-false",
      prompt: "CSS-in-JS solutions like styled-components inject styles at runtime, which can impact performance compared to static CSS files.",
      options: ["True", "False"],
      correctAnswer: "True",
    },
    {
      id: "q8",
      type: "single-choice",
      prompt: "What does hydration mean in the context of React SSR?",
      options: [
        "The process of pre-rendering components on the server and shipping HTML to the browser",
        "The process where React attaches event listeners to server-rendered HTML, making it interactive",
        "Loading data from an API and injecting it into the initial page state",
        "Converting JSX into HTML strings for static site generation",
      ],
      correctAnswer: "The process where React attaches event listeners to server-rendered HTML, making it interactive",
    },
    {
      id: "q9",
      type: "single-choice",
      prompt: "What is the purpose of React's Suspense boundary?",
      options: [
        "To handle async data fetching and show fallback UI while content is loading",
        "To catch JavaScript runtime errors and display error messages",
        "To suspend animations during a browser's heavy computation phase",
        "To defer component hydration for low-priority off-screen elements",
      ],
      correctAnswer: "To handle async data fetching and show fallback UI while content is loading",
    },
    {
      id: "q10",
      type: "single-choice",
      prompt: "What is tree shaking in modern JavaScript bundlers?",
      options: [
        "The process of removing unused code from the final production bundle",
        "Reordering component render trees for optimal performance",
        "Splitting component hierarchies for lazy loading",
        "Shaking out CSS specificity conflicts before bundling",
      ],
      correctAnswer: "The process of removing unused code from the final production bundle",
    },
  ],
};

// Fallback questions for unconfigured slugs
const FALLBACK_QUESTIONS = ASSESSMENT_QUESTIONS["js-dev"];

const ASSESSMENT_TITLES: Record<string, string> = {
  "html-css": "HTML & CSS Specialist",
  "js-dev": "JavaScript Developer",
  "py-systems": "Advanced Python Systems",
  "ai-ml": "AI & Machine Learning Specialist",
  "cyber-sec": "Cyber Security Analyst",
  "k8s-cloud": "Kubernetes Systems",
  "git-ops": "Git & Version Control",
  "docker-core": "Docker Systems",
  "frontend-path": "Frontend Developer Career Path",
  "backend-path": "Backend Developer Career Path",
  "ui-ux-path": "UI/UX Product Designer",
  "mobile-dev": "Mobile App Developer",
};

const ASSESSMENT_DURATIONS: Record<string, number> = {
  "html-css": 1200,       // 20 mins
  "js-dev": 1500,         // 25 mins
  "py-systems": 1800,     // 30 mins
  "ai-ml": 1800,          // 30 mins
  "cyber-sec": 2100,      // 35 mins
  "k8s-cloud": 1500,      // 25 mins
  "git-ops": 900,         // 15 mins
  "docker-core": 1200,    // 20 mins
  "frontend-path": 2400,  // 40 mins
  "backend-path": 2700,   // 45 mins
  "ui-ux-path": 1800,     // 30 mins
  "mobile-dev": 1800,     // 30 mins
};

// Fisher-Yates shuffle
function shuffleArray<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export async function calculateReadiness(db: any, assess: any) {
  const level = assess.level || (assess.difficulty ? assess.difficulty.toLowerCase() : "beginner");
  const requiredMcq = assess.mcqRequired || (level === "beginner" ? 5 : level === "intermediate" ? 10 : 15);
  const requiredWritten = assess.writtenRequired || (level === "beginner" ? 5 : level === "intermediate" ? 7 : 10);
  
  const mcqQuestions = await db.collection("questions").find({
    assessmentSlug: assess.slug,
    enabled: { $ne: false },
    type: { $ne: "written" }
  }).toArray();
  
  const writtenQuestions = await db.collection("questions").find({
    assessmentSlug: assess.slug,
    enabled: { $ne: false },
    type: "written"
  }).toArray();

  const availableMcq = mcqQuestions.length;
  const availableWritten = writtenQuestions.length;

  const totalRequired = requiredMcq + requiredWritten;
  const totalAvailable = availableMcq + availableWritten;

  let readinessStatus: "READY" | "INCOMPLETE" | "LOCKED" = "LOCKED";
  if (availableMcq >= requiredMcq && availableWritten >= requiredWritten) {
    readinessStatus = "READY";
  } else if (totalAvailable > 0) {
    readinessStatus = "INCOMPLETE";
  } else {
    readinessStatus = "LOCKED";
  }

  return {
    requiredMcq,
    availableMcq,
    requiredWritten,
    availableWritten,
    totalRequired,
    totalAvailable,
    readinessStatus,
    comingSoon: readinessStatus !== "READY"
  };
}

// Shuffle options within a question (preserving correct answer reference)
function shuffleQuestionOptions(questions: any[]): any[] {
  return questions.map((q) => {
    if (q.type === "true-false" || !q.options) return q;
    const shuffledOptions = shuffleArray(q.options as string[]);
    return { ...q, options: shuffledOptions };
  });
}

// ─── Server Actions ──────────────────────────────────────────────────────────

export async function getAssessmentQuestions(slug: string) {
  const { db } = await connectToDatabase();
  const session = await getSession();

  if (session) {
    const activeAttempt = await db.collection("attempts").findOne({
      userId: session.userId,
      assessmentSlug: slug,
      submittedAt: null
    });
    if (activeAttempt && activeAttempt.questionIds && activeAttempt.questionIds.length > 0) {
      const attemptQuestions = await db.collection("questions")
        .find({ id: { $in: activeAttempt.questionIds }, assessmentSlug: slug })
        .toArray();
      const serialized = JSON.parse(JSON.stringify(attemptQuestions));
      // Sort by the original questionIds order
      serialized.sort((a: any, b: any) => activeAttempt.questionIds.indexOf(a.id) - activeAttempt.questionIds.indexOf(b.id));
      return shuffleQuestionOptions(serialized);
    }
  }

  const dbQuestions = await db.collection("questions")
    .find({ assessmentSlug: slug, enabled: { $ne: false } })
    .toArray();

  if (dbQuestions.length === 0) {
    const base = ASSESSMENT_QUESTIONS[slug] || FALLBACK_QUESTIONS;
    const shuffled = shuffleArray(base);
    return shuffleQuestionOptions(shuffled);
  }

  const serialized = JSON.parse(JSON.stringify(dbQuestions));
  const shuffled = shuffleArray(serialized);
  return shuffleQuestionOptions(shuffled);
}

export async function getAssessmentDuration(slug: string): Promise<number> {
  const { db } = await connectToDatabase();
  const assess = await db.collection("assessments").findOne({ slug });
  if (assess && assess.duration) {
    return assess.duration;
  }
  return ASSESSMENT_DURATIONS[slug] || 1200;
}

export async function createAttempt(slug: string) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  const { db } = await connectToDatabase();
  const assess = await db.collection("assessments").findOne({ slug });
  if (!assess) throw new Error("Assessment not found");

  const readiness = await calculateReadiness(db, assess);
  if (readiness.readinessStatus !== "READY") {
    throw new Error("This assessment is not available yet (Coming Soon)");
  }

  // ── Abandoned attempt cleanup ──────────────────────────────────────────────
  // Determine the assessment duration so we can expire stale in-progress attempts.
  const durationSecs = assess.duration || ASSESSMENT_DURATIONS[slug] || 1200;
  // Grace period: duration + 10 minutes
  const expiryMs = (durationSecs + 600) * 1000;
  const expiryDate = new Date(Date.now() - expiryMs);

  // Mark expired abandoned attempts so they don’t pile up indefinitely.
  // We do NOT delete them — historical records are preserved with status=EXPIRED.
  await db.collection("attempts").updateMany(
    {
      userId: session.userId,
      assessmentSlug: slug,
      submittedAt: null,
      startedAt: { $lt: expiryDate }
    },
    { $set: { submittedAt: new Date(), status: "EXPIRED", score: 0, passed: false } }
  );

  // Fetch all enabled questions for this assessment
  const allQuestions = await db.collection("questions")
    .find({ assessmentSlug: slug, enabled: { $ne: false } })
    .toArray();

  let questionIds: string[] = [];
  if (allQuestions.length > 0) {
    const mcqs = allQuestions.filter(q => q.type !== "written");
    const writtens = allQuestions.filter(q => q.type === "written");

    const reqMcqs = assess.mcqRequired || 5;
    const reqWrittens = assess.writtenRequired || 5;

    // Shuffle and pick specified counts
    const selectedMcqs = shuffleArray(mcqs).slice(0, reqMcqs);
    const selectedWrittens = shuffleArray(writtens).slice(0, reqWrittens);

    questionIds = [...selectedMcqs, ...selectedWrittens].map(q => q.id);
  }

  const newAttempt = {
    userId: session.userId,
    assessmentSlug: slug,
    assessmentTitle: assess?.title || assess?.name || ASSESSMENT_TITLES[slug] || "Skill Evaluation",
    score: 0,
    passed: false,
    startedAt: new Date(),
    submittedAt: null,
    answers: {},
    questionIds, // Store selected questions for this attempt
  };

  const result = await db.collection("attempts").insertOne(newAttempt);
  return result.insertedId.toString();
}

export async function submitAttempt(attemptId: string, answers: Record<string, string>) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  const { db } = await connectToDatabase();

  const attempt = await db.collection("attempts").findOne({ _id: new ObjectId(attemptId) });
  if (!attempt) throw new Error("Attempt not found");
  if (attempt.userId !== session.userId) throw new Error("Forbidden");

  // Idempotency check: if already submitted, return saved results
  if (attempt.submittedAt) {
    return { passed: attempt.passed, score: attempt.score, pendingEvaluation: attempt.pendingEvaluation };
  }

  // ── Server-side timer expiry enforcement ────────────────────────────────────
  // Fetch the expected duration for this assessment (authoritative server value).
  const assess = await db.collection("assessments").findOne(
    { slug: attempt.assessmentSlug },
    { projection: { duration: 1, mcqRequired: 1, writtenRequired: 1 } }
  );
  const durationSecs = assess?.duration || ASSESSMENT_DURATIONS[attempt.assessmentSlug] || 1200;
  // Allow a 5-minute server grace period beyond the official time
  const graceSecs = 300;
  const elapsedSecs = attempt.startedAt
    ? (Date.now() - new Date(attempt.startedAt).getTime()) / 1000
    : 0;
  const isExpired = elapsedSecs > durationSecs + graceSecs;

  // If expired, use the last auto-saved answers rather than any newly submitted ones
  const effectiveAnswers = isExpired ? (attempt.answers || {}) : answers;

  let questions: any[] = [];
  if (attempt.questionIds && attempt.questionIds.length > 0) {
    questions = await db.collection("questions")
      .find({ id: { $in: attempt.questionIds }, assessmentSlug: attempt.assessmentSlug })
      .toArray();
    questions.sort((a: any, b: any) => attempt.questionIds.indexOf(a.id) - attempt.questionIds.indexOf(b.id));
  } else {
    questions = await db.collection("questions")
      .find({ assessmentSlug: attempt.assessmentSlug, enabled: { $ne: false } })
      .toArray();
  }

  if (questions.length === 0) {
    questions = ASSESSMENT_QUESTIONS[attempt.assessmentSlug] || FALLBACK_QUESTIONS;
  }

  let totalPoints = 0;
  let anyFailed = false;

  for (const q of questions) {
    const userAnswer = effectiveAnswers[q.id] || "";
    if (q.type === "written") {
      try {
        const evalResult = await evaluateWrittenAnswer(
          attemptId,
          session.userId,
          attempt.assessmentSlug,
          q.id,
          userAnswer
        );
        if (evalResult.evaluationStatus === "FAILED" || evalResult.evaluationStatus === "PROCESSING" || evalResult.evaluationStatus === "RETRYING") {
          anyFailed = true;
        }
        totalPoints += (evalResult.finalScore || 0) / 100;
      } catch (err) {
        // Groq failure: mark pending but don’t crash the submission
        anyFailed = true;
      }
    } else {
      if (userAnswer.trim().toLowerCase() === (q.correctAnswer || "").trim().toLowerCase()) {
        totalPoints += 1;
      }
    }
  }

  // Divide by the number of questions actually assigned to this attempt
  const assignedCount = attempt.questionIds?.length || questions.length;
  const pct = assignedCount > 0 ? Math.round((totalPoints / assignedCount) * 100) : 0;
  const passed = pct >= 70;

  await db.collection("attempts").updateOne(
    { _id: new ObjectId(attemptId) },
    {
      $set: {
        answers: effectiveAnswers,
        score: pct,
        passed,
        submittedAt: new Date(),
        pendingEvaluation: anyFailed
      },
    }
  );

  // If successfully graded (no failures) and passed, generate certificate
  if (passed && !anyFailed) {
    const randomBytes = crypto.randomBytes(6).toString("hex").toUpperCase();
    const year = new Date().getFullYear();
    const certNum = `YUKTI-${year}-${randomBytes}`;

    const user = await db.collection("users").findOne({ _id: new ObjectId(session.userId) });

    const existingCert = await db.collection("certificates").findOne({ attemptId });
    if (!existingCert) {
      const grade = pct >= 90 ? "A+" : pct >= 80 ? "A" : pct >= 70 ? "B+" : "B";
      const digitalSig = crypto.createHash("sha256")
        .update(`${certNum}:${session.userId}:${attemptId}`)
        .digest("hex")
        .substring(0, 32)
        .toUpperCase();

      const newCertificate = {
        userId: session.userId,
        assessmentSlug: attempt.assessmentSlug,
        assessmentTitle: attempt.assessmentTitle,
        attemptId,
        certificateNumber: certNum,
        issueDate: new Date(),
        candidateName: user?.name || "Candidate",
        score: pct,
        grade,
        status: "active",
        version: "1.0",
        verificationUrl: `/verify?id=${certNum}`,
        digitalSignature: digitalSig,
      };

      await db.collection("certificates").insertOne(newCertificate);

      // Reward XP
      await db.collection("users").updateOne(
        { _id: new ObjectId(session.userId) },
        { $inc: { "profile.xp": 250 } }
      );
    }
  }

  return { passed, score: pct, pendingEvaluation: anyFailed };
}

export async function verifyCertificateAction(id: string) {
  const { db } = await connectToDatabase();
  const cert = await db.collection("certificates").findOne({ certificateNumber: id.trim() });
  if (!cert) return null;

  // Load level and elapsed time for exact rendering of the Certificate component
  const [assess, attempt] = await Promise.all([
    db.collection("assessments").findOne({ slug: cert.assessmentSlug }),
    cert.attemptId
      ? db
          .collection("attempts")
          .findOne({ _id: new ObjectId(cert.attemptId) })
          .catch(() => null)
      : Promise.resolve(null),
  ]);

  const level = assess?.difficulty || "All Levels";
  let elapsedMinutes = 15;
  if (attempt && attempt.startedAt && attempt.submittedAt) {
    const diffMs =
      new Date(attempt.submittedAt).getTime() -
      new Date(attempt.startedAt).getTime();
    elapsedMinutes = Math.max(1, Math.round(diffMs / 60000));
  }

  // Pre-fetch QR code server-side as base64 to avoid client-side CORS issues
  const verifyUrl = `https://yuktilabskills.vercel.app/verify?id=${cert.certificateNumber}`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=96x96&data=${encodeURIComponent(verifyUrl)}&format=png&color=1a1a1a&bgcolor=ffffff`;
  let qrCodeBase64 = "";
  try {
    const qrRes = await fetch(qrUrl);
    if (qrRes.ok) {
      const arrayBuffer = await qrRes.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      qrCodeBase64 = `data:image/png;base64,${buffer.toString("base64")}`;
    }
  } catch (e) {
    console.error("Failed to fetch QR code server-side in verifyCertificateAction:", e);
  }

  return {
    candidateName: cert.candidateName,
    assessmentTitle: cert.assessmentTitle,
    issueDate: cert.issueDate,
    score: cert.score,
    grade: cert.grade,
    status: cert.status || "active",
    digitalSignature: cert.digitalSignature,
    verificationUrl: cert.verificationUrl,
    elapsedMinutes,
    level,
    certificateNumber: cert.certificateNumber,
    qrCodeBase64
  };
}

export async function getAssessmentsAction() {
  const { db } = await connectToDatabase();
  // Return active assessments, calculate readiness dynamically
  const assessments = await db.collection("assessments").find({ isActive: { $ne: false } }).toArray();
  const serialized = JSON.parse(JSON.stringify(assessments));
  
  for (const assess of serialized) {
    const readiness = await calculateReadiness(db, assess);
    Object.assign(assess, readiness);
    // Maintain backward compatibility for fields:
    assess.comingSoon = readiness.comingSoon;
    assess.questions = readiness.totalAvailable;
  }
  return serialized;
}

export async function trackEventAction(name: string, metadata: any = {}) {
  const session = await getSession();
  const { db } = await connectToDatabase();
  await db.collection("activity_logs").insertOne({
    userId: session?.userId || null,
    email: session?.email || null,
    eventName: name,
    metadata,
    timestamp: new Date(),
  });
}

// Resuming active in-progress attempt logic
export async function getActiveAttemptAction(slug: string) {
  const session = await getSession();
  if (!session) return null;

  const { db } = await connectToDatabase();
  const active = await db.collection("attempts").findOne({
    userId: session.userId,
    assessmentSlug: slug,
    submittedAt: null
  });
  if (!active) return null;
  return JSON.parse(JSON.stringify(active));
}

// Periodically auto-saves candidates response during the test session
export async function saveAttemptProgressAction(attemptId: string, answers: Record<string, string>, timeLeft: number) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  // Basic format validation
  if (!attemptId || typeof attemptId !== "string" || !/^[a-f0-9]{24}$/i.test(attemptId)) {
    throw new Error("Invalid attempt ID");
  }

  // Clamp timeLeft to a safe range (0 – 7200 seconds)
  const safeTimeLeft = Math.max(0, Math.min(7200, Number(timeLeft) || 0));

  // Sanitize answers: cap total payload at 512 KB
  const serialized = JSON.stringify(answers);
  if (serialized.length > 512 * 1024) {
    throw new Error("Answers payload too large");
  }

  const { db } = await connectToDatabase();

  // Only update attempts owned by this user (prevents other-user writes)
  await db.collection("attempts").updateOne(
    { _id: new ObjectId(attemptId), userId: session.userId, submittedAt: null },
    { $set: { answers, timeLeft: safeTimeLeft, updatedAt: new Date() } }
  );
  return { success: true };
}

// Dynamic Course/Certificate Enrollment Flow
export async function enrollInAssessmentAction(slug: string) {
  const session = await getSession();
  if (!session) return { error: "Login required to enroll" };

  const { db } = await connectToDatabase();
  const assess = await db.collection("assessments").findOne({ slug });
  if (!assess) return { error: "Assessment not found" };

  const readiness = await calculateReadiness(db, assess);
  if (readiness.readinessStatus !== "READY") {
    return { error: "Enrollment is locked for this certificate (Coming Soon)" };
  }
  
  const existing = await db.collection("enrollments").findOne({
    userId: session.userId,
    assessmentSlug: slug
  });

  if (!existing) {
    await db.collection("enrollments").insertOne({
      userId: session.userId,
      assessmentSlug: slug,
      enrolledAt: new Date()
    });
    
    // Log Enrollment Telemetry Event
    await db.collection("activity_logs").insertOne({
      userId: session.userId,
      email: session.email,
      eventName: "Course Enrolled",
      metadata: { slug },
      timestamp: new Date()
    });
  }

  return { success: true };
}

export async function checkEnrollmentAction(slug: string) {
  const session = await getSession();
  if (!session) return { enrolled: false };

  const { db } = await connectToDatabase();
  const existing = await db.collection("enrollments").findOne({
    userId: session.userId,
    assessmentSlug: slug
  });

  return { enrolled: !!existing };
}

export async function saveCertificateImageAction(certificateId: string, base64Image: string) {
  const session = await getSession();
  if (!session) return { error: "Unauthorized" };

  if (!certificateId || !base64Image) {
    return { error: "Certificate ID and image data are required" };
  }

  try {
    const { db } = await connectToDatabase();
    
    // Check if certificate exists
    const cert = await db.collection("certificates").findOne({ certificateNumber: certificateId });
    if (!cert) {
      return { error: "Certificate not found" };
    }

    // Owner validation
    if (cert.userId !== session.userId && session.role !== "admin") {
      return { error: "Unauthorized" };
    }

    // Return current image URL if already uploaded
    if (cert.certificateImageUrl) {
      return { success: true, url: cert.certificateImageUrl };
    }

    const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
    if (!privateKey) {
      console.error("[IMAGEKIT] Private key is missing in env!");
      return { error: "ImageKit credentials are not configured on the server." };
    }

    const authHeader = "Basic " + Buffer.from(privateKey + ":").toString("base64");
    const uploadUrl = "https://upload.imagekit.io/api/v1/files/upload";

    const formData = new FormData();
    formData.append("file", base64Image); // data:image/png;base64,...
    formData.append("fileName", `YuktiLabs-Certificate-${certificateId}.png`);
    formData.append("useUniqueFileName", "false");
    formData.append("folder", "/certificates");

    const response = await fetch(uploadUrl, {
      method: "POST",
      headers: {
        Authorization: authHeader,
      },
      body: formData,
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("[IMAGEKIT] Upload failed:", errText);
      return { error: "Failed to upload image to ImageKit server." };
    }

    const resData = await response.json();
    const imageUrl = resData.url;

    // Update MongoDB record
    await db.collection("certificates").updateOne(
      { certificateNumber: certificateId },
      { $set: { certificateImageUrl: imageUrl } }
    );

    return { success: true, url: imageUrl };
  } catch (err: any) {
    console.error("[IMAGEKIT] Error in saveCertificateImageAction:", err);
    return { error: err.message || "An unexpected error occurred during image storage." };
  }
}
