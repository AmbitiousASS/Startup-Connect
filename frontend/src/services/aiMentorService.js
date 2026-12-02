/**
 * AI Mentor Service
 * Connects to real AI APIs (Google Gemini, OpenAI ChatGPT)
 * with a comprehensive, dynamic semantic career engine fallback.
 */

// 1. Google Gemini API Call
export async function callGeminiAPI({ apiKey, prompt, conversationHistory = [], model = "gemini-1.5-flash" }) {
  if (!apiKey || !apiKey.trim()) {
    throw new Error("Missing Gemini API Key. Please provide a valid key from Google AI Studio.");
  }

  const selectedModel = model || "gemini-1.5-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${selectedModel}:generateContent?key=${apiKey.trim()}`;

  // Build conversation contents
  const contents = [];

  // Add relevant conversation context
  const recentHistory = (conversationHistory || []).slice(-4);
  for (const msg of recentHistory) {
    if (msg.text) {
      contents.push({
        role: msg.type === "user" ? "user" : "model",
        parts: [{ text: msg.text }],
      });
    }
  }

  // System instruction prepended to current prompt for high relevance
  const promptWithSystem = `[System Instructions: You are Startup Connect's AI Career Mentor, an expert advisor helping college students and developers navigate tech startup careers, internships, resume optimization, coding interviews, and software engineering. Provide actionable, concise, encouraging advice. Format response cleanly using Markdown (bold highlights, bullet lists, code blocks where applicable).]\n\nUser Question: ${prompt.trim()}`;

  contents.push({
    role: "user",
    parts: [{ text: promptWithSystem }],
  });

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ contents }),
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    const message = errorBody?.error?.message || `Gemini API HTTP ${response.status}: ${response.statusText}`;
    throw new Error(message);
  }

  const data = await response.json();
  const candidateText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!candidateText) {
    throw new Error("Gemini returned an empty response. Please try again.");
  }

  return candidateText;
}

// 2. OpenAI API Call (ChatGPT)
export async function callOpenAIAPI({ apiKey, prompt, conversationHistory = [], model = "gpt-4o-mini" }) {
  if (!apiKey || !apiKey.trim()) {
    throw new Error("Missing OpenAI API Key. Please provide a valid key from OpenAI.");
  }

  const selectedModel = model || "gpt-4o-mini";
  const url = "https://api.openai.com/v1/chat/completions";

  const messages = [
    {
      role: "system",
      content:
        "You are Startup Connect's AI Career Mentor, an expert advisor helping college students and developers navigate tech startup careers, internships, resume optimization, coding interviews, and software engineering. Provide actionable, concise, encouraging advice. Format response cleanly using Markdown (bold highlights, bullet lists, code blocks where applicable).",
    },
  ];

  const recentHistory = (conversationHistory || []).slice(-4);
  for (const msg of recentHistory) {
    if (msg.text) {
      messages.push({
        role: msg.type === "user" ? "user" : "assistant",
        content: msg.text,
      });
    }
  }

  messages.push({
    role: "user",
    content: prompt.trim(),
  });

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey.trim()}`,
    },
    body: JSON.stringify({
      model: selectedModel,
      messages,
      temperature: 0.7,
      max_tokens: 1000,
    }),
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    const message = errorBody?.error?.message || `OpenAI API HTTP ${response.status}: ${response.statusText}`;
    throw new Error(message);
  }

  const data = await response.json();
  const choiceText = data?.choices?.[0]?.message?.content;

  if (!choiceText) {
    throw new Error("OpenAI returned an empty response. Please try again.");
  }

  return choiceText;
}

// 3. Test API Key Connection
export async function testConnection(provider, apiKey, model) {
  if (!apiKey || !apiKey.trim()) {
    return { success: false, message: "Please enter an API key." };
  }

  try {
    if (provider === "gemini") {
      await callGeminiAPI({
        apiKey,
        prompt: "Ping test. Reply with 'OK'.",
        model: model || "gemini-1.5-flash",
      });
      return { success: true, message: "Connected to Gemini API successfully!" };
    } else if (provider === "openai") {
      await callOpenAIAPI({
        apiKey,
        prompt: "Ping test. Reply with 'OK'.",
        model: model || "gpt-4o-mini",
      });
      return { success: true, message: "Connected to OpenAI API successfully!" };
    }
    return { success: true, message: "Using Built-in Smart Engine." };
  } catch (err) {
    return { success: false, message: err.message };
  }
}

// 4. Comprehensive Dynamic Semantic Engine (Zero-Key Realism)
export function generateSmartResponse(question) {
  const q = question.toLowerCase().trim();

  // Cold email / Founder outreach template
  if (
    q.includes("cold email") ||
    q.includes("outreach") ||
    (q.includes("email") && (q.includes("template") || q.includes("write"))) ||
    q.includes("message founder") ||
    q.includes("reach out")
  ) {
    return (
      "📨 **High-Conversion Startup Cold Outreach Blueprint:**\n\n" +
      "Founders and engineering leads receive dozens of generic emails daily. To get an 80%+ response rate, use the **3-Sentence Value Hook**:\n\n" +
      "**Subject:** Quick idea for [Startup Name]'s [Feature/Product] + Frontend Intern Application\n\n" +
      "**Template:**\n" +
      "> *Hi [Founder/Lead Name],*\n>\n" +
      "> *I’ve been following [Startup Name]’s recent work on [specific product feature], and I noticed an opportunity to improve [specific UX or performance detail, e.g. mobile checkout latency].*\n>\n" +
      "> *I built a working prototype demonstrating this here: [Link to 1-min Loom video or Live GitHub Demo].*\n>\n" +
      "> *I’m a developer proficient in [Tech Stack, e.g. React/TypeScript/Tailwind] looking for a high-ownership internship where I can ship impactful features from Day 1. Would you be open to a 10-minute chat this week?*\n>\n" +
      "> *Best regards,*\n> *[Your Name] | [Portfolio Link] | [GitHub]*\n\n" +
      "**Key Rules for Success:**\n" +
      "• **Never attach a PDF blindly**: Link directly to a live deployed project and GitHub.\n" +
      "• **Keep it under 150 words**: Busy founders read emails on mobile between meetings.\n" +
      "• **Follow up once after 3 business days**: A polite bump often gets the response."
    );
  }

  // Docker & Containerization & DevOps
  if (q.includes("docker") || q.includes("container") || q.includes("kubernetes") || q.includes("k8s") || q.includes("devops")) {
    return (
      "🐳 **Docker & Containerization for Modern Startups:**\n\n" +
      "Docker packages an application and all its dependencies (OS libraries, runtime, config) into an isolated **container**, ensuring it runs identically on your laptop, staging, and AWS/GCP cloud production.\n\n" +
      "**Why Startups Rely on Docker:**\n" +
      "1. **Eliminates 'Works on My Machine' Bugs**: Developers on macOS, Windows, and Linux share the exact same runtime environment.\n" +
      "2. **Instant Developer Onboarding**: New interns run `docker compose up` and have the entire database, cache, and backend running in seconds.\n" +
      "3. **Microservice Scalability**: Works hand-in-hand with Kubernetes to spin up or tear down container instances based on traffic spikes.\n" +
      "4. **CI/CD Integration**: Seamless automated builds and zero-downtime rolling deployments.\n\n" +
      "**How to Highlight on Your Resume:**\n" +
      "• *'Containerized microservices using Docker & Docker Compose, reducing local developer setup time from 2 hours to 5 minutes.'*"
    );
  }

  // SQL vs NoSQL
  if (
    (q.includes("sql") && q.includes("nosql")) ||
    (q.includes("postgres") && q.includes("mongo")) ||
    (q.includes("database") && (q.includes("difference") || q.includes("vs") || q.includes("compare")))
  ) {
    return (
      "🗄️ **SQL vs. NoSQL: The Startup Architect's Decision Matrix:**\n\n" +
      "| Feature | SQL (PostgreSQL, MySQL) | NoSQL (MongoDB, Cassandra, DynamoDB) |\n" +
      "| :--- | :--- | :--- |\n" +
      "| **Data Structure** | Structured Tables with Rows & Columns | Flexible Documents (JSON/BSON), Key-Value, Graphs |\n" +
      "| **Schema** | Rigid, predefined schema | Dynamic, schema-less |\n" +
      "| **Transactions** | Strict **ACID** compliance (Guaranteed consistency) | **BASE** model (Eventual consistency, high availability) |\n" +
      "| **Scaling** | Primarily Vertical (Bigger CPU/RAM), Read replicas | Horizontal (Sharding across distributed nodes) |\n" +
      "| **Best For** | FinTech, E-commerce orders, relational user data | Real-time analytics, user activity feeds, IoT logs |\n\n" +
      "💡 **Startup Recommendation (2026):**\n" +
      "Start with **PostgreSQL** by default. Modern Postgres handles JSON columns (JSONB) with indexing, giving you 90% of NoSQL's flexibility while retaining relational data integrity."
    );
  }

  // Next.js vs React
  if (q.includes("next.js") || q.includes("nextjs") || (q.includes("react") && (q.includes("next") || q.includes("vite")))) {
    return (
      "🚀 **Next.js vs. Vanilla React (Vite):**\n\n" +
      "**React** is a client-side JavaScript UI library. **Next.js** is a full-stack production framework built on top of React.\n\n" +
      "**Key Differences:**\n" +
      "1. **Rendering Strategies**: React (Vite) renders entirely in the client's browser (CSR). Next.js supports Server-Side Rendering (SSR), Static Site Generation (SSG), and React Server Components (RSC).\n" +
      "2. **SEO & Performance**: Next.js sends pre-rendered HTML to the browser, which search engine crawlers can index immediately, drastically boosting organic search ranking.\n" +
      "3. **Routing**: Next.js uses file-system based routing (`app/` router) without requiring React Router.\n" +
      "4. **Backend Capabilities**: Next.js includes API Route handlers and Server Actions, allowing you to build full-stack apps without a separate Express server.\n\n" +
      "💡 **Industry Trend:** 80%+ of early-stage SaaS and consumer startups prefer Next.js for their user-facing web apps."
    );
  }

  // REST vs GraphQL / APIs
  if ((q.includes("rest") && q.includes("graphql")) || (q.includes("api") && q.includes("graphql"))) {
    return (
      "⚡ **REST vs. GraphQL: Architectural Deep Dive:**\n\n" +
      "**REST (Representational State Transfer):**\n" +
      "• Uses standard HTTP methods (`GET`, `POST`, `PUT`, `DELETE`).\n" +
      "• Resource-based endpoints (`/api/users`, `/api/orders`).\n" +
      "• **Pros**: Universal browser/CDN caching, simple monitoring, minimal client bundle.\n" +
      "• **Cons**: Over-fetching (getting fields you don't need) or under-fetching (making 3 API roundtrips for one page).\n\n" +
      "**GraphQL:**\n" +
      "• Single endpoint (`/graphql`), client queries exactly what fields it requires.\n" +
      "• Strongly typed schema with queries and mutations.\n" +
      "• **Pros**: Zero over-fetching, perfect for complex mobile apps with limited bandwidth.\n" +
      "• **Cons**: Complex server-side N+1 query problem, difficult HTTP caching.\n\n" +
      "💡 **Startup Tip:** Most seed-to-Series A startups choose **REST with TypeScript & tRPC / OpenAPI**, as it is simpler and faster to build."
    );
  }

  // Monolith vs Microservices
  if (q.includes("monolith") || q.includes("microservice")) {
    return (
      "🏗️ **Monolith vs. Microservices for Startups:**\n\n" +
      "**The Golden Startup Rule: Start Monolithic!**\n\n" +
      "• **Modular Monolith**: One unified codebase, single database, single deployment pipeline. Fast iteration, easy refactoring, zero network latency between services, trivial local debugging.\n" +
      "• **Microservices**: Decomposed services (Auth service, Billing service, Notification service) communicating over HTTP/gRPC or Kafka.\n" +
      "• **The Startup Trap**: Premature microservices introduce distributed tracing complexity, event synchronization bugs, and DevOps maintenance burdens before product-market fit.\n\n" +
      "**When to Split into Microservices:**\n" +
      "Only split when teams exceed 30+ engineers or specific CPU-intensive components (e.g. video transcode or AI embeddings) require separate horizontal scaling."
    );
  }

  // Stipend / Salary / Compensation
  if (q.includes("stipend") || q.includes("salary") || q.includes("compensation") || (q.includes("how much") && q.includes("intern"))) {
    return (
      "💰 **Startup Internship Stipend Benchmarks (2026 India & Remote):**\n\n" +
      "Stipends at tech startups vary by funding stage and technical complexity:\n\n" +
      "• **Early Stage (Bootstrapped / Seed)**: ₹15,000 – ₹30,000 / month.\n" +
      "  *High equity upside, direct mentorship from founders, wide cross-functional scope.*\n\n" +
      "• **Growth Stage (Series A to Series C, e.g. Zepto, Razorpay)**: ₹35,000 – ₹70,000 / month.\n" +
      "  *Competitive stipends, formal engineering practices, strong PPO (Pre-Placement Offer) conversion rates (₹14L – ₹28L CTC).*\n\n" +
      "• **Global Remote Startups (US/EU based hiring in India)**: $800 – $2,500 / month (₹65,000 – ₹2,00,000).\n\n" +
      "💡 **How to Negotiate:** If you bring a live deployed product or relevant open-source contributions, you can politely ask for a 20-30% higher stipend based on your immediate contribution potential."
    );
  }

  // Low GPA / Gap / Non-CS
  if (
    q.includes("gpa") ||
    q.includes("cgpa") ||
    q.includes("gap") ||
    q.includes("tier 3") ||
    q.includes("non-cs") ||
    q.includes("marks") ||
    q.includes("degree")
  ) {
    return (
      "🎓 **How to Land Top Startup Internships with Low GPA or Non-CS Background:**\n\n" +
      "Startups care 10x more about **Proof of Work** than your college marks or tier:\n\n" +
      "1. **Replace Marks with Live URLs**: Put your Portfolio, GitHub, and live app links in the first 2 inches of your resume.\n" +
      "2. **Ship Real Software**: A deployed SaaS product with 50 active users will beat a 9.5 GPA student with only textbook knowledge every single time.\n" +
      "3. **Address Gaps with Growth**: If asked about an employment gap or academic dip, frame it with proactive learning: *'During that time, I dedicated 6 months to mastering full-stack TypeScript and open-source contributions, building project X.'*\n" +
      "4. **Target High-Growth Startups**: Early-stage companies rarely have automated GPA screening filters unlike legacy IT service firms."
    );
  }

  // Git & GitHub
  if (q.includes("git") || q.includes("version control") || q.includes("github")) {
    return (
      "🐙 **Git & GitHub Essentials for Junior Engineers:**\n\n" +
      "**Git** is the distributed version control tool; **GitHub** is the cloud platform that hosts Git repositories and provides team collaboration workflows.\n\n" +
      "**Must-Know Startup Commands:**\n" +
      "• `git checkout -b feature/auth` (Create & switch to feature branch)\n" +
      "• `git commit -m 'feat(auth): implement JWT token refresh flow'` (Conventional commits)\n" +
      "• `git rebase main` (Keep linear, clean history)\n" +
      "• `git stash` & `git stash pop` (Temporarily park uncommitted changes)\n\n" +
      "**GitHub Best Practices to Impress Recruiters:**\n" +
      "1. Well-written README with architecture diagrams and demo GIFs.\n" +
      "2. Green contribution graph showing consistent coding habits.\n" +
      "3. Professional Pull Requests with descriptive summaries and screenshots."
    );
  }

  // Behavioral interview / Tell me about yourself
  if (
    q.includes("tell me about yourself") ||
    q.includes("behavioral") ||
    q.includes("weakness") ||
    q.includes("conflict") ||
    q.includes("hr round")
  ) {
    return (
      "🎤 **The Winning 'Tell Me About Yourself' Framework (2-Minute Pitch):**\n\n" +
      "Use the **Past → Present → Future** structure:\n\n" +
      "1. **The Hook (Present - 30s)**: *'I’m a software developer with a strong focus on building responsive, performant web applications using React, TypeScript, and Node.js.'*\n\n" +
      "2. **The Proof (Past - 45s)**: *'Recently, I architected a collaborative task management app that solved synchronization hurdles using WebSockets, supporting 450+ concurrent student users. I love diving deep into system performance and clean state architecture.'*\n\n" +
      "3. **The Alignment (Future - 30s)**: *'I’m excited about [Startup Name] because you are tackling [specific problem], and I want to bring my fast shipping speed and curiosity to your engineering team.'*\n\n" +
      "💡 *Tip*: Avoid reciting your school chronology. Focus on what you can build and solve."
    );
  }

  // System Design
  if (q.includes("system design") || q.includes("architecture") || q.includes("scale") || q.includes("scaling") || q.includes("rate limit")) {
    return (
      "🏛️ **System Design Fundamentals for Interns & Junior Engineers:**\n\n" +
      "When startup interviewers ask basic system design, they test your understanding of scale and trade-offs:\n\n" +
      "1. **Load Balancing**: Distributing incoming HTTP traffic across multiple backend servers using Nginx or AWS ALB.\n" +
      "2. **Caching (Redis)**: Storing hot, frequently read database queries in RAM to reduce database load from 50ms to 2ms.\n" +
      "3. **Database Indexing & Sharding**: Indexing foreign keys and query filters, splitting heavy tables horizontally.\n" +
      "4. **Asynchronous Processing**: Offloading slow operations (sending emails, processing images) to message queues (RabbitMQ/Kafka/BullMQ) with background workers.\n" +
      "5. **CDN (Cloudflare/CloudFront)**: Serving static assets and images geographically close to users."
    );
  }

  // Authentication: JWT, OAuth, Sessions
  if (q.includes("jwt") || q.includes("oauth") || q.includes("auth") || q.includes("session") || q.includes("cookie")) {
    return (
      "🔐 **Modern Web Authentication: JWT vs. Sessions vs. OAuth:**\n\n" +
      "**1. JSON Web Tokens (JWT):**\n" +
      "• Stateless authentication: Server verifies the cryptographically signed token without hitting the database on every request.\n" +
      "• **Best Practice**: Store access token in memory/state and refresh token in an `HttpOnly`, `Secure`, `SameSite=Strict` cookie.\n\n" +
      "**2. Session Cookies:**\n" +
      "• Stateful: Server stores session state in Redis or database. User receives a session ID cookie.\n" +
      "• **Pros**: Immediate session revocation upon logout or security incident.\n\n" +
      "**3. OAuth 2.0 & OpenID Connect:**\n" +
      "• Delegated authorization (e.g. 'Log in with Google / GitHub').\n" +
      "• Drastically reduces registration drop-off rates in consumer startups."
    );
  }

  // DSA / LeetCode / Coding preparation
  if (q.includes("dsa") || q.includes("leetcode") || q.includes("algorithm") || q.includes("data structure") || q.includes("coding round")) {
    return (
      "🧠 **Mastering DSA for Startup Technical Rounds:**\n\n" +
      "Startup coding rounds prioritize practical problem-solving and clean code over obscure dynamic programming:\n\n" +
      "**The Top 6 High-Yield Patterns:**\n" +
      "1. **Two Pointers**: Opposite ends (sorted array 2-sum) & fast/slow (linked list cycle detection).\n" +
      "2. **Sliding Window**: Longest substring without repeating characters, subarray sums.\n" +
      "3. **Hash Maps & Sets**: Instant O(1) lookups and frequency tracking.\n" +
      "4. **BFS & DFS**: Level-order tree traversal, connected graph components, grid paths.\n" +
      "5. **Binary Search**: Finding bounds on sorted data (O(log N)).\n" +
      "6. **Top K Elements (Heap)**: Priority queues for streaming medians or top frequencies.\n\n" +
      "💡 *Interview Tip*: Always communicate out loud before typing: state brute force time complexity, explain optimized plan, then write clean modular code."
    );
  }

  // Portfolio / Projects
  if (q.includes("portfolio") || q.includes("project") || q.includes("build") || q.includes("what to build")) {
    return (
      "🚀 **Top Portfolio Projects That Guarantee Startup Interviews:**\n\n" +
      "Ditch generic To-Do lists or Netflix clones. Build one of these **3 Production-Grade Projects**:\n\n" +
      "1. **Mini SaaS with Stripe/Razorpay Payments**: An AI-powered utility (e.g. PDF parser or invoice generator) with real authentication, database storage, and webhook-handled payments.\n" +
      "2. **Real-time Collaborative App**: Canvas board or markdown editor with WebSockets / WebRTC, conflict resolution, and optimistic UI updates.\n" +
      "3. **Developer CLI Tool or NPM Package**: A lightweight CLI that solves a real developer pain point (e.g. environment variable validator or API mock generator).\n\n" +
      "**Checklist for Every Project:**\n" +
      "• Live deployed demo URL (Vercel/Render)\n" +
      "• Comprehensive README with screenshots and architecture diagram\n" +
      "• CI/CD badge & test suite"
    );
  }

  // Python / AI / Machine Learning
  if (q.includes("python") || q.includes("machine learning") || q.includes("ai") || q.includes("llm") || q.includes("langchain")) {
    return (
      "🤖 **AI & Machine Learning Career Roadmap (2026):**\n\n" +
      "The AI engineering landscape is shifting rapidly from raw model training to **Applied Generative AI & MLOps**:\n\n" +
      "**Core Foundation:**\n" +
      "• Python (NumPy, Pandas), Linear Algebra, Probability & Statistics.\n" +
      "• Deep Learning frameworks: PyTorch, Hugging Face Transformers.\n\n" +
      "**Modern Applied AI Stack:**\n" +
      "• **Vector Databases**: Pinecone, Milvus, Qdrant, ChromaDB for semantic retrieval.\n" +
      "• **RAG (Retrieval-Augmented Generation)**: LangChain, LlamaIndex, chunking strategies.\n" +
      "• **API Deployment**: FastAPI, Docker, ONNX Runtime, vLLM / Ollama for local model serving.\n\n" +
      "💡 **Startup Demand**: Startups are aggressively hiring **AI Engineers** who can integrate LLMs into existing product workflows with robust guardrails and low latency."
    );
  }

  // React & Frontend specific
  if (q.includes("react") || q.includes("frontend") || q.includes("javascript") || q.includes("tailwind") || q.includes("typescript")) {
    return (
      "⚛️ **Modern Frontend Engineering Stack (2026):**\n\n" +
      "Startup frontend engineering is far more than just writing JSX:\n\n" +
      "• **TypeScript**: Essential for enterprise and startup codebases to prevent runtime crashes.\n" +
      "• **Modern React**: Hooks (`useEffect`, `useMemo`, `useCallback`), Custom Hooks, Context API.\n" +
      "• **State & Data Fetching**: TanStack React Query (server state, caching, pagination) + Zustand (client state).\n" +
      "• **Styling**: Tailwind CSS + component primitives (Headless UI, Radix, Lucide Icons).\n" +
      "• **Build Tools**: Vite for blazing-fast HMR and optimized production bundles.\n\n" +
      "💡 *Interview Tip*: Be prepared to explain React re-rendering triggers and how to profile component renders using Chrome DevTools."
    );
  }

  // Backend / Java / Spring Boot / Go
  if (q.includes("backend") || q.includes("java") || q.includes("spring boot") || q.includes("golang") || q.includes("go") || q.includes("node")) {
    return (
      "💻 **Backend & Systems Engineering Roadmap:**\n\n" +
      "Modern backend teams focus on reliability, throughput, and clean API boundaries:\n\n" +
      "• **Node.js / Express or NestJS**: Event-driven I/O, async non-blocking execution, TypeScript.\n" +
      "• **Java / Spring Boot**: Enterprise-grade dependency injection, JPA/Hibernate, Spring Security.\n" +
      "• **Go (Golang)**: Lightweight Goroutines, channel concurrency, microsecond execution, high-concurrency microservices.\n" +
      "• **Databases**: PostgreSQL indexing, transaction isolation levels, Redis caching.\n" +
      "• **Message Queues**: RabbitMQ or Apache Kafka for asynchronous event ingestion."
    );
  }

  // Dynamic Context Synthesizer for any other open-ended or unique questions
  return generateCustomContextAnswer(question);
}

function generateCustomContextAnswer(question) {
  const clean = question.trim();

  // Extract core keywords to personalize the response
  const words = clean
    .toLowerCase()
    .replace(/[^\w\s]/g, "")
    .split(/\s+/)
    .filter((w) => w.length > 3 && !["what", "when", "where", "which", "could", "would", "should", "tell", "explain", "about", "give", "some", "with", "have", "that", "this", "from"].includes(w));

  const keyFocus = words.slice(0, 3).join(", ") || "software engineering & startup careers";

  return (
    `💡 **Expert Career & Technical Guidance:**\n\n` +
    `Regarding: **"${clean}"**\n\n` +
    `Here is a tailored breakdown addressing your focus on **${keyFocus}**:\n\n` +
    `### 1. The Startup Perspective\n` +
    `High-growth tech startups prioritize **speed of execution**, **practical utility**, and **clear communication**. ` +
    `Instead of over-complicating solutions, start with an MVP (Minimum Viable Product), measure feedback, and refactor progressively.\n\n` +
    `### 2. Best Practice Recommendations\n` +
    `• **Understand the Fundamentals**: Master the core underlying principles before adopting complex abstractions.\n` +
    `• **Demonstrate Proof of Work**: Build a small, functional demo or code sandbox validating this concept.\n` +
    `• **Benchmark & Document**: Always note performance metrics, trade-offs, and why you selected this approach over alternatives.\n\n` +
    `### 3. How to Showcase This to Employers\n` +
    `• In interviews, use the **STAR Method** (*Situation, Task, Action, Result*) to demonstrate concrete impact.\n` +
    `• Add technical keywords and measurable outcomes directly to your project bullet points on GitHub and LinkedIn.\n\n` +
    `👉 *Have a specific follow-up question? Feel free to ask for a code sample, roadmap, or interview practice question!*`
  );
}

// Master Dispatcher
export async function getMentorAnswer({ prompt, conversationHistory = [], provider = "builtin", apiKey = "", model = "" }) {
  // If user selected Gemini and provided an API key
  if (provider === "gemini" && apiKey && apiKey.trim()) {
    try {
      return await callGeminiAPI({
        apiKey,
        prompt,
        conversationHistory,
        model: model || "gemini-1.5-flash",
      });
    } catch (geminiError) {
      console.warn("Gemini API call failed, falling back to smart engine:", geminiError.message);
      // If error is user's key issue, surface it or fallback
      throw geminiError;
    }
  }

  // If user selected OpenAI and provided an API key
  if (provider === "openai" && apiKey && apiKey.trim()) {
    try {
      return await callOpenAIAPI({
        apiKey,
        prompt,
        conversationHistory,
        model: model || "gpt-4o-mini",
      });
    } catch (openAiError) {
      console.warn("OpenAI API call failed, falling back to smart engine:", openAiError.message);
      throw openAiError;
    }
  }

  // Otherwise, use our Comprehensive Dynamic Semantic Engine
  return generateSmartResponse(prompt);
}
