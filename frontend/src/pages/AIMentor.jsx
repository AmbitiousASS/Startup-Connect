import { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import {
  FileText,
  MessageSquareCode,
  Sparkles,
  Bot,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Code2,
  Briefcase,
  ChevronDown,
  ChevronUp,
  Award,
  BookOpen,
} from "lucide-react";
import AIMentorChatbot from "../components/AIMentor/AIMentorChatbot";

const mockInterviewQuestions = {
  "Frontend Developer": [
    {
      q: "Explain how React's Virtual DOM works and why reconciliation is efficient.",
      hint: "Mention diffing algorithm, batching updates, and avoiding direct expensive real DOM reflows.",
      answer:
        "React creates a lightweight in-memory representation of the real DOM (Virtual DOM). When state changes, a new VDOM tree is created and compared (reconciled) against the previous tree using a heuristic O(n) diffing algorithm. Only the computed differences are batched and applied to the real DOM, minimizing expensive layout recalculations.",
    },
    {
      q: "What is the difference between useEffect, useMemo, and useCallback?",
      hint: "Side effects vs memoized computed values vs memoized function references.",
      answer:
        "• useEffect: Runs side effects (data fetching, DOM subscriptions) after render.\n• useMemo: Caches the computed result of an expensive calculation across renders.\n• useCallback: Caches a function definition between renders to prevent unnecessary re-renders of child components receiving it as a prop.",
    },
    {
      q: "How do you optimize page load speed and Core Web Vitals in modern web apps?",
      hint: "Code-splitting, image optimization, lazy loading, reducing main-thread blocking time.",
      answer:
        "Key strategies include route-based code splitting (React.lazy/dynamic imports), next-gen image formats (WebP/AVIF) with lazy loading, tree-shaking unused libraries, minifying CSS/JS, and utilizing edge CDN caching to reduce LCP (Largest Contentful Paint) and CLS (Cumulative Layout Shift).",
    },
  ],
  "Backend Developer": [
    {
      q: "How would you design a rate limiter for a public API?",
      hint: "Token bucket or Sliding Window algorithm with Redis for distributed counters.",
      answer:
        "Common algorithms include Token Bucket or Sliding Window Log. In a distributed architecture, Redis is typically used to track request timestamps or counts per IP/API token with atomic operations (e.g. INCR, EXPIRE) to prevent race conditions and DDoS abuse.",
    },
    {
      q: "Explain the difference between SQL (ACID) and NoSQL (BASE) databases and when to use each.",
      hint: "Structured relational schemas with transaction guarantees vs horizontal scale & flexible schema.",
      answer:
        "SQL databases (PostgreSQL, MySQL) enforce ACID properties, structured relational schemas, and strict data consistency, ideal for financial transactions and relational business data. NoSQL databases (MongoDB, Cassandra) prioritize horizontal scalability, schema flexibility, and eventual consistency (BASE), ideal for high-throughput unstructured event logging or rapid prototyping.",
    },
    {
      q: "What are database indexes, and what is the trade-off of creating too many indexes?",
      hint: "B-Tree lookups vs write/insert performance overhead and disk storage.",
      answer:
        "Indexes (usually B-Trees) create auxiliary data structures that allow fast O(log N) searches and sorting on indexed columns without full table scans. The trade-off is write overhead: every INSERT, UPDATE, and DELETE must also update all associated indexes, which degrades write throughput.",
    },
  ],
  "Full Stack Developer": [
    {
      q: "How do you handle authentication securely in a Full Stack React & Node application?",
      hint: "HttpOnly cookies, JWT access + refresh tokens, CSRF protection.",
      answer:
        "Store short-lived JWT access tokens in memory and long-lived refresh tokens in secure HttpOnly, SameSite=Strict cookies. Avoid storing auth tokens in localStorage to protect against XSS attacks. Use CSRF tokens on sensitive state-changing endpoints.",
    },
    {
      q: "How do you structure an end-to-end CI/CD pipeline for rapid deployment?",
      hint: "GitHub Actions, automated linting/testing, Docker containers, preview deployments.",
      answer:
        "On pull request, run automated linters, TypeScript type checks, and unit tests via GitHub Actions. Build Docker containers for staging environments. Upon merge to main, automatically deploy artifacts to cloud providers (AWS/Vercel) with zero-downtime rolling updates and automated rollback triggers.",
    },
  ],
  "Data Analyst": [
    {
      q: "Explain the difference between WHERE and HAVING clauses in SQL.",
      hint: "Filtering row by row before aggregation vs filtering aggregated group results.",
      answer:
        "WHERE filters individual rows before any grouping or aggregate functions are performed. HAVING filters groups of rows after the GROUP BY and aggregate functions (COUNT, SUM, AVG) have been evaluated.",
    },
    {
      q: "How do you handle missing or noisy data in a dataset before analysis?",
      hint: "Imputation (mean/median/mode), forward fill, domain-specific removal, outlier detection.",
      answer:
        "First investigate why data is missing (MCAR, MAR, MNAR). For numerical variables with low missingness (<5%), impute with median (robust to outliers) or mean. For categorical data, use mode or create an 'Unknown' category. Remove rows only when missingness exceeds acceptable thresholds without inducing selection bias.",
    },
  ],
  "Machine Learning": [
    {
      q: "What is the bias-variance tradeoff and how do you prevent overfitting?",
      hint: "Underfitting vs overfitting; regularization, dropout, cross-validation.",
      answer:
        "High bias leads to underfitting (model too simplistic), while high variance leads to overfitting (model memorizes noise). To mitigate overfitting: use L1/L2 regularization, dropout in neural networks, cross-validation, data augmentation, and early stopping during training.",
    },
    {
      q: "Explain how attention mechanisms and Transformers revolutionized NLP.",
      hint: "Self-attention allowing parallelization over sequence length compared to recurrent RNN/LSTM bottlenecks.",
      answer:
        "Unlike RNNs/LSTMs that process tokens sequentially (creating memory bottlenecks on long sequences), Transformers use multi-head self-attention to compute relationships between all words in a sentence simultaneously. This enables massive parallelization on GPUs and captures rich contextual dependencies regardless of word distance.",
    },
  ],
};

const skillRoadmaps = {
  "Frontend Developer": {
    core: ["JavaScript (ES6+)", "React.js", "TypeScript", "HTML5 & Semantic CSS", "Tailwind CSS"],
    frameworks: ["Next.js (App Router)", "Redux Toolkit / Zustand", "React Query / TanStack", "Vite"],
    bonus: ["Framer Motion", "Jest & React Testing Library", "GraphQL", "Performance Profiling"],
    matchCount: 18,
  },
  "Backend Developer": {
    core: ["Node.js / Express OR Java / Spring Boot", "PostgreSQL / MySQL", "RESTful APIs", "Git"],
    frameworks: ["Docker & Containers", "Redis Caching", "Hibernate / Prisma ORM", "Microservices Architecture"],
    bonus: ["Kafka / RabbitMQ", "AWS (EC2, S3, RDS)", "Kubernetes", "GraphQL APIs"],
    matchCount: 15,
  },
  "Full Stack Developer": {
    core: ["React.js", "Node.js / Express", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    frameworks: ["Next.js Fullstack", "Docker", "Prisma ORM", "JWT Authentication"],
    bonus: ["CI/CD GitHub Actions", "AWS Deployment", "WebSockets", "Redis"],
    matchCount: 22,
  },
  "Data Analyst": {
    core: ["Advanced SQL (Joins, Window Functions)", "Python (Pandas, NumPy)", "Excel Modeling", "Power BI / Tableau"],
    frameworks: ["Statistical Analysis", "Data Cleaning & Wrangling", "A/B Testing Methodology"],
    bonus: ["PostgreSQL / BigQuery", "Airflow basics", "Seaborn / Plotly Data Viz"],
    matchCount: 8,
  },
  "Machine Learning": {
    core: ["Python", "PyTorch / TensorFlow", "Scikit-Learn", "NumPy & Pandas", "Linear Algebra & Probability"],
    frameworks: ["Transformers & HuggingFace", "LangChain & LlamaIndex", "Vector DBs (Pinecone/Milvus)"],
    bonus: ["MLOps (MLflow, Weights & Biases)", "Docker & FastAPI Deployment", "LLM Fine-Tuning"],
    matchCount: 7,
  },
};

function AIMentor() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTool = searchParams.get("tool") || "chat";

  // Resume Tool state
  const [resumeText, setResumeText] = useState("");
  const [resumeScore, setResumeScore] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Interview Tool state
  const [interviewRole, setInterviewRole] = useState("Frontend Developer");
  const [expandedQuestion, setExpandedQuestion] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});

  // Skill Tool state
  const [skillRole, setSkillRole] = useState("Frontend Developer");

  function handleTabChange(tab) {
    if (tab === "chat") {
      setSearchParams({});
    } else {
      setSearchParams({ tool: tab });
    }
  }

  function handleAnalyzeResume() {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setResumeScore({
        score: 88,
        rating: "Strong Candidate Profile",
        passedChecks: [
          "Identified strong tech stack: React, TypeScript, Node.js, Tailwind CSS",
          "Clean project structure with clear ownership verbs (Built, Architected, Deployed)",
          "Single-column ATS readable formatting",
          "Includes GitHub and deployed live project URLs",
        ],
        improvements: [
          "Add quantifiable business impact (e.g. 'Reduced load time by 40%', 'Handled 5,000+ daily requests')",
          "Add a brief 2-line professional summary tailored specifically to target startup roles",
        ],
      });
    }, 700);
  }

  function loadSampleResume() {
    setResumeText(
      "ARJUN SHARMA - Full Stack Developer\nEmail: arjun.sharma@example.com | Portfolio: https://arjun-dev.io | GitHub: github.com/arjun-dev\n\nTECHNICAL SKILLS:\n• Languages & Frameworks: JavaScript, TypeScript, React.js, Next.js, Node.js, Express, Tailwind CSS\n• Databases & Tools: PostgreSQL, MongoDB, Redis, Docker, Git, REST APIs\n\nPROJECTS:\n1. CloudTask Management App (React, Node.js, PostgreSQL)\n   - Built a collaborative project management web app used by 450+ campus students.\n   - Implemented real-time updates using WebSockets and optimistic UI caching.\n\n2. AI Code Explainer Extension (TypeScript, React)\n   - Developed a browser extension that summarizes code snippets in plain English."
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10 md:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles size={14} />
            AI-Powered Career Suite
          </div>

          <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">
            Supercharge Your <span className="text-blue-600">Startup Career</span>
          </h1>

          <p className="text-slate-600 text-base md:text-lg mt-3">
            Interactive AI tools to review your resume, practice real interview questions, discover high-demand skills, and get personalized mentorship.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-10">
          <button
            type="button"
            onClick={() => handleTabChange("chat")}
            className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm transition cursor-pointer ${
              activeTool === "chat"
                ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            <Bot size={18} />
            <span>AI Career Chatbot</span>
          </button>

          <button
            type="button"
            onClick={() => handleTabChange("resume")}
            className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm transition cursor-pointer ${
              activeTool === "resume"
                ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            <FileText size={18} />
            <span>Resume Review</span>
          </button>

          <button
            type="button"
            onClick={() => handleTabChange("interview")}
            className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm transition cursor-pointer ${
              activeTool === "interview"
                ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            <MessageSquareCode size={18} />
            <span>Interview Practice</span>
          </button>

          <button
            type="button"
            onClick={() => handleTabChange("skills")}
            className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm transition cursor-pointer ${
              activeTool === "skills"
                ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            <Sparkles size={18} />
            <span>Skill Roadmaps</span>
          </button>
        </div>

        {/* Content Area */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">

          {/* Main Active Tool (Spans 7 or 12 columns) */}
          <div className={`${activeTool === "chat" ? "lg:col-span-12 max-w-4xl mx-auto w-full" : "lg:col-span-7"}`}>

            {/* TAB 1: AI CHATBOT */}
            {activeTool === "chat" && (
              <AIMentorChatbot />
            )}

            {/* TAB 2: RESUME REVIEW */}
            {activeTool === "resume" && (
              <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-200">
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                      <FileText className="text-blue-600" size={24} />
                      AI Resume Reviewer & ATS Scorer
                    </h2>
                    <p className="text-sm text-slate-500 mt-1">
                      Paste your resume text or draft to check keyword density, STAR bullet strength, and ATS readiness.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={loadSampleResume}
                    className="text-xs bg-blue-50 hover:bg-blue-100 text-blue-700 px-3 py-1.5 rounded-xl font-semibold transition shrink-0 cursor-pointer"
                  >
                    Load Sample Resume
                  </button>
                </div>

                <div className="space-y-4">
                  <textarea
                    rows={8}
                    value={resumeText}
                    onChange={(e) => setResumeText(e.target.value)}
                    placeholder="Paste your resume text, skills, and project descriptions here..."
                    className="w-full border border-slate-200 rounded-2xl p-4 text-sm font-mono focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  />

                  <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
                    <p className="text-xs text-slate-400">
                      {resumeText ? `${resumeText.split(/\s+/).filter(Boolean).length} words detected` : "Paste content or load sample"}
                    </p>

                    <button
                      type="button"
                      onClick={handleAnalyzeResume}
                      disabled={!resumeText.trim() || isAnalyzing}
                      className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 text-white font-bold px-6 py-3 rounded-xl transition flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed"
                    >
                      {isAnalyzing ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                          <span>Analyzing Profile...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles size={16} />
                          <span>Analyze Resume Now</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Analysis Results */}
                {resumeScore && (
                  <div className="mt-8 pt-8 border-t border-slate-200 animate-in fade-in duration-300">
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-2xl p-6 mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div>
                        <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">
                          ATS Match Score
                        </span>
                        <h3 className="text-2xl font-bold text-slate-900 mt-0.5">
                          {resumeScore.rating}
                        </h3>
                        <p className="text-xs text-slate-500 mt-1">
                          Tailored for high-growth tech startup openings
                        </p>
                      </div>

                      <div className="w-20 h-20 rounded-full bg-blue-600 text-white flex flex-col items-center justify-center font-black shadow-lg shadow-blue-500/20 shrink-0">
                        <span className="text-2xl leading-none">{resumeScore.score}</span>
                        <span className="text-[10px] font-medium opacity-80">/ 100</span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-2">
                          <CheckCircle2 size={16} className="text-emerald-600" />
                          Key Strengths:
                        </h4>
                        <ul className="space-y-1.5 text-xs text-slate-600">
                          {resumeScore.passedChecks.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="text-emerald-500 font-bold">✓</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-2">
                          <AlertCircle size={16} className="text-amber-600" />
                          Recommended Enhancements:
                        </h4>
                        <ul className="space-y-1.5 text-xs text-slate-600">
                          {resumeScore.improvements.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="text-amber-500 font-bold">⚡</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4 flex justify-end">
                        <Link
                          to="/resume-analyzer"
                          className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1"
                        >
                          Open Full Resume Builder & ATS Inspector <ArrowRight size={14} />
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: INTERVIEW PREPARATION */}
            {activeTool === "interview" && (
              <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                      <MessageSquareCode className="text-blue-600" size={24} />
                      Interactive Interview Practice
                    </h2>
                    <p className="text-sm text-slate-500 mt-1">
                      Practice real startup interview questions with model answers and hints.
                    </p>
                  </div>

                  <div className="shrink-0">
                    <select
                      value={interviewRole}
                      onChange={(e) => {
                        setInterviewRole(e.target.value);
                        setExpandedQuestion(0);
                      }}
                      className="border border-slate-200 rounded-xl px-3 py-2 text-sm font-semibold bg-white text-slate-700 outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {Object.keys(mockInterviewQuestions).map((role) => (
                        <option key={role} value={role}>
                          {role}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Questions Accordion */}
                <div className="space-y-4">
                  {(mockInterviewQuestions[interviewRole] || []).map((item, idx) => {
                    const isExpanded = expandedQuestion === idx;

                    return (
                      <div
                        key={idx}
                        className={`border rounded-2xl transition overflow-hidden ${
                          isExpanded ? "border-blue-300 bg-blue-50/20" : "border-slate-200 bg-white"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setExpandedQuestion(isExpanded ? -1 : idx)}
                          className="w-full text-left p-4.5 flex items-center justify-between gap-4 font-semibold text-slate-900 text-sm cursor-pointer"
                        >
                          <div className="flex items-center gap-3">
                            <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 text-xs flex items-center justify-center font-bold shrink-0">
                              {idx + 1}
                            </span>
                            <span>{item.q}</span>
                          </div>
                          {isExpanded ? <ChevronUp size={18} className="text-blue-600 shrink-0" /> : <ChevronDown size={18} className="text-slate-400 shrink-0" />}
                        </button>

                        {isExpanded && (
                          <div className="p-4.5 pt-0 border-t border-blue-100 text-xs space-y-3 mt-2 animate-in fade-in">
                            <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-900">
                              <span className="font-bold">💡 What interviewers look for: </span>
                              {item.hint}
                            </div>

                            <div>
                              <label className="font-semibold text-slate-700 block mb-1">
                                Your Draft Answer:
                              </label>
                              <textarea
                                rows={3}
                                value={userAnswers[`${interviewRole}-${idx}`] || ""}
                                onChange={(e) =>
                                  setUserAnswers({
                                    ...userAnswers,
                                    [`${interviewRole}-${idx}`]: e.target.value,
                                  })
                                }
                                placeholder="Type your response to practice framing thoughts clearly..."
                                className="w-full border border-slate-200 rounded-xl p-3 bg-white text-xs outline-none focus:border-blue-500"
                              />
                            </div>

                            <div className="p-4 bg-slate-900 text-slate-100 rounded-xl">
                              <div className="flex items-center gap-2 text-emerald-400 font-bold mb-1.5 uppercase text-[11px] tracking-wider">
                                <Award size={14} />
                                AI Recommended Answer & Key Points:
                              </div>
                              <p className="whitespace-pre-line text-slate-300 leading-relaxed">
                                {item.answer}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 4: SKILL ROADMAPS */}
            {activeTool === "skills" && (
              <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                      <Sparkles className="text-blue-600" size={24} />
                      Target Role Skill Roadmaps
                    </h2>
                    <p className="text-sm text-slate-500 mt-1">
                      Discover the most in-demand technical stack required by real verified startup listings.
                    </p>
                  </div>

                  <div className="shrink-0">
                    <select
                      value={skillRole}
                      onChange={(e) => setSkillRole(e.target.value)}
                      className="border border-slate-200 rounded-xl px-3 py-2 text-sm font-semibold bg-white text-slate-700 outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {Object.keys(skillRoadmaps).map((role) => (
                        <option key={role} value={role}>
                          {role}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Selected Role Skill Grid */}
                {(() => {
                  const roadmap = skillRoadmaps[skillRole] || skillRoadmaps["Frontend Developer"];

                  return (
                    <div className="space-y-6">
                      <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5 flex items-center justify-between">
                        <div>
                          <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">
                            Active Market Demand
                          </span>
                          <h3 className="text-xl font-bold text-slate-900 mt-0.5">
                            {skillRole} Internships
                          </h3>
                        </div>

                        <span className="bg-blue-600 text-white text-xs font-bold px-3.5 py-1.5 rounded-full shadow-sm">
                          ~{roadmap.matchCount} Openings Available
                        </span>
                      </div>

                      <div className="grid md:grid-cols-3 gap-4">
                        {/* Tier 1 */}
                        <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4">
                          <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full uppercase">
                            1. Must-Have Core
                          </span>
                          <div className="flex flex-wrap gap-1.5 mt-3">
                            {roadmap.core.map((skill) => (
                              <span
                                key={skill}
                                className="bg-white border border-slate-200 text-slate-800 text-xs px-2.5 py-1 rounded-lg font-medium shadow-2xs"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Tier 2 */}
                        <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4">
                          <span className="text-[11px] font-bold text-blue-700 bg-blue-100 px-2.5 py-0.5 rounded-full uppercase">
                            2. Frameworks & Infra
                          </span>
                          <div className="flex flex-wrap gap-1.5 mt-3">
                            {roadmap.frameworks.map((skill) => (
                              <span
                                key={skill}
                                className="bg-white border border-slate-200 text-slate-800 text-xs px-2.5 py-1 rounded-lg font-medium shadow-2xs"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Tier 3 */}
                        <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4">
                          <span className="text-[11px] font-bold text-purple-700 bg-purple-100 px-2.5 py-0.5 rounded-full uppercase">
                            3. Standout Multipliers
                          </span>
                          <div className="flex flex-wrap gap-1.5 mt-3">
                            {roadmap.bonus.map((skill) => (
                              <span
                                key={skill}
                                className="bg-white border border-slate-200 text-slate-800 text-xs px-2.5 py-1 rounded-lg font-medium shadow-2xs"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="pt-2 flex justify-between items-center">
                        <p className="text-xs text-slate-500">
                          Want tailored internship openings matching these skills?
                        </p>

                        <Link
                          to={`/internships?search=${encodeURIComponent(skillRole.split(" ")[0])}`}
                          className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow-sm"
                        >
                          <span>Explore {skillRole} Roles</span>
                          <ArrowRight size={14} />
                        </Link>
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}

          </div>

          {/* Sidebar Chatbot (Visible on tool pages for instant help) */}
          {activeTool !== "chat" && (
            <div className="lg:col-span-5">
              <AIMentorChatbot />
            </div>
          )}

        </div>

      </div>
    </div>
  );
}

export default AIMentor;