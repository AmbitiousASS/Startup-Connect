import { useState, useRef, useEffect } from "react";
import {
  Bot,
  Send,
  User,
  Sparkles,
  Trash2,
  Settings,
  Copy,
  Check,
  Cpu,
} from "lucide-react";
import useAIMentor from "../../hooks/useAIMentor";
import AIMentorConfigModal from "./AIMentorConfigModal";

const promptSuggestions = [
  "How to optimize my resume for ATS?",
  "Common React & Frontend interview questions?",
  "Java & Spring Boot backend roadmap",
  "How to get a startup internship with no experience?",
  "Top AI & Machine Learning skills in 2026",
  "What is Docker and why do startups use it?",
  "Difference between SQL and NoSQL databases",
  "Give me a cold email template for founders",
];

function AIMentorChatbot() {
  const {
    messages = [],
    isTyping = false,
    askMentor,
    clearChat,
    provider,
    setProvider,
    geminiApiKey,
    setGeminiApiKey,
    openaiApiKey,
    setOpenaiApiKey,
    geminiModel,
    setGeminiModel,
    openaiModel,
    setOpenaiModel,
    isConfigModalOpen,
    setIsConfigModalOpen,
  } = useAIMentor();

  const [input, setInput] = useState("");
  const [copiedCodeIndex, setCopiedCodeIndex] = useState(null);
  const messagesEndRef = useRef(null);

  function scrollToBottom() {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  function handleSend(e) {
    e?.preventDefault();
    if (!input.trim() || isTyping) return;

    askMentor(input);
    setInput("");
  }

  function handlePromptClick(prompt) {
    if (isTyping) return;
    askMentor(prompt);
  }

  function handleCopy(codeText, index) {
    navigator.clipboard.writeText(codeText);
    setCopiedCodeIndex(index);
    setTimeout(() => {
      setCopiedCodeIndex(null);
    }, 2000);
  }

  // Enhanced Markdown Formatter (Bold, Code blocks, Headers, Blockquotes, Lists, Tables)
  function renderFormattedMessage(text) {
    if (!text) return null;

    // Check for code blocks ```lang ... ```
    if (text.includes("```")) {
      const parts = text.split(/(```[\s\S]*?```)/g);
      return parts.map((part, partIdx) => {
        if (part.startsWith("```") && part.endsWith("```")) {
          const lines = part.slice(3, -3).trim().split("\n");
          const firstLine = lines[0].trim();
          const hasLang = /^[a-zA-Z0-9_-]+$/.test(firstLine);
          const language = hasLang ? firstLine : "code";
          const codeContent = hasLang ? lines.slice(1).join("\n") : lines.join("\n");

          return (
            <div
              key={partIdx}
              className="my-3 rounded-xl overflow-hidden bg-slate-900 border border-slate-800 text-xs font-mono"
            >
              <div className="bg-slate-800 px-4 py-1.5 flex items-center justify-between text-slate-400 border-b border-slate-700/60">
                <span className="uppercase text-[10px] font-bold tracking-wider">{language}</span>
                <button
                  type="button"
                  onClick={() => handleCopy(codeContent, partIdx)}
                  className="flex items-center gap-1 hover:text-white transition cursor-pointer text-[11px]"
                >
                  {copiedCodeIndex === partIdx ? (
                    <>
                      <Check size={12} className="text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="p-4 overflow-x-auto text-slate-100 leading-relaxed">
                <code>{codeContent}</code>
              </pre>
            </div>
          );
        }
        return <div key={partIdx}>{renderTextLines(part)}</div>;
      });
    }

    return renderTextLines(text);
  }

  function renderInlineFormatting(line) {
    // Splits line by bold **...** and inline code `...`
    const parts = line.split(/(\*\*.*?\*\*|`.*?`)/g);

    return parts.map((part, idx) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={idx} className="font-bold text-slate-900">
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
        return (
          <code
            key={idx}
            className="bg-slate-100 text-indigo-700 px-1.5 py-0.5 rounded-md font-mono text-xs border border-slate-200"
          >
            {part.slice(1, -1)}
          </code>
        );
      }
      if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
        return (
          <em key={idx} className="italic text-slate-700">
            {part.slice(1, -1)}
          </em>
        );
      }
      return part;
    });
  }

  function renderTextLines(rawText) {
    const lines = rawText.split("\n");

    return lines.map((line, idx) => {
      const trimmed = line.trim();

      if (!trimmed) {
        return <div key={idx} className="h-2" />;
      }

      // Headers (### or ##)
      if (line.startsWith("### ")) {
        return (
          <h4 key={idx} className="font-bold text-slate-900 text-sm mt-3 mb-1 flex items-center gap-1.5">
            {renderInlineFormatting(line.slice(4))}
          </h4>
        );
      }
      if (line.startsWith("## ")) {
        return (
          <h3 key={idx} className="font-bold text-slate-900 text-base mt-3 mb-1">
            {renderInlineFormatting(line.slice(3))}
          </h3>
        );
      }

      // Blockquote (> )
      if (line.startsWith("> ")) {
        return (
          <blockquote
            key={idx}
            className="border-l-4 border-blue-500 bg-blue-50/50 pl-3.5 py-1 my-1 text-slate-700 italic rounded-r-lg text-xs"
          >
            {renderInlineFormatting(line.slice(2))}
          </blockquote>
        );
      }

      // Bullet points
      if (line.startsWith("• ") || line.startsWith("- ") || line.startsWith("* ")) {
        return (
          <div key={idx} className="flex items-start gap-2 mt-1 pl-1 text-slate-700 leading-relaxed">
            <span className="text-blue-600 font-bold shrink-0 mt-0.5">•</span>
            <div className="flex-1">{renderInlineFormatting(line.slice(2))}</div>
          </div>
        );
      }

      // Numbered items (1. , 2. )
      const numMatch = line.match(/^(\d+)\.\s+(.*)/);
      if (numMatch) {
        return (
          <div key={idx} className="flex items-start gap-2 mt-1.5 pl-1 text-slate-700 leading-relaxed">
            <span className="font-bold text-blue-600 shrink-0 text-xs mt-0.5 bg-blue-50 px-1.5 py-0.5 rounded-full">
              {numMatch[1]}
            </span>
            <div className="flex-1">{renderInlineFormatting(numMatch[2])}</div>
          </div>
        );
      }

      // Standard paragraph
      return (
        <p key={idx} className="mt-1 text-slate-700 leading-relaxed">
          {renderInlineFormatting(line)}
        </p>
      );
    });
  }

  function getActiveBadge() {
    if (provider === "gemini") {
      const hasKey = !!geminiApiKey;
      return (
        <button
          type="button"
          onClick={() => setIsConfigModalOpen(true)}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white/15 hover:bg-white/25 text-white text-[11px] font-semibold transition cursor-pointer"
          title="Click to configure Gemini API"
        >
          <Sparkles size={13} className="text-amber-300" />
          <span>Gemini {geminiModel?.replace("gemini-", "") || "Flash"}</span>
          <span className={`w-1.5 h-1.5 rounded-full ${hasKey ? "bg-emerald-400" : "bg-amber-300"}`}></span>
        </button>
      );
    }
    if (provider === "openai") {
      const hasKey = !!openaiApiKey;
      return (
        <button
          type="button"
          onClick={() => setIsConfigModalOpen(true)}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white/15 hover:bg-white/25 text-white text-[11px] font-semibold transition cursor-pointer"
          title="Click to configure ChatGPT API"
        >
          <span>🤖 {openaiModel || "GPT-4o"}</span>
          <span className={`w-1.5 h-1.5 rounded-full ${hasKey ? "bg-emerald-400" : "bg-amber-300"}`}></span>
        </button>
      );
    }
    return (
      <button
        type="button"
        onClick={() => setIsConfigModalOpen(true)}
        className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white/15 hover:bg-white/25 text-white text-[11px] font-semibold transition cursor-pointer"
        title="Using Built-in Engine. Click to connect Gemini or ChatGPT API"
      >
        <Cpu size={13} className="text-blue-200" />
        <span>Smart Engine</span>
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
      </button>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-[650px] relative">
      {/* Config Modal */}
      <AIMentorConfigModal
        isOpen={isConfigModalOpen}
        onClose={() => setIsConfigModalOpen(false)}
        provider={provider}
        setProvider={setProvider}
        geminiApiKey={geminiApiKey}
        setGeminiApiKey={setGeminiApiKey}
        openaiApiKey={openaiApiKey}
        setOpenaiApiKey={setOpenaiApiKey}
        geminiModel={geminiModel}
        setGeminiModel={setGeminiModel}
        openaiModel={openaiModel}
        setOpenaiModel={setOpenaiModel}
      />

      {/* Chatbot Header */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 p-4 text-white flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-xs border border-white/25 flex items-center justify-center shadow-inner shrink-0">
            <Bot size={22} className="text-white" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-base text-white">AI Career Mentor</h3>
              {getActiveBadge()}
            </div>
            <p className="text-[11px] text-blue-100 font-medium hidden sm:block">
              Real-time career guidance, coding roadmaps & interview prep
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsConfigModalOpen(true)}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition text-xs flex items-center gap-1 font-medium cursor-pointer"
            title="Configure Gemini or OpenAI API Key"
          >
            <Settings size={15} />
            <span className="hidden md:inline">API Settings</span>
          </button>

          <button
            type="button"
            onClick={clearChat}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white/90 hover:text-white transition text-xs flex items-center gap-1 font-medium cursor-pointer"
            title="Reset conversation"
          >
            <Trash2 size={15} />
            <span className="hidden md:inline">Clear</span>
          </button>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-slate-50/50">
        {/* Prompt Suggestions */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-3.5 shadow-2xs mb-2">
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 uppercase tracking-wide">
              <Sparkles size={14} className="text-amber-500" />
              Popular Career & Tech Questions:
            </div>
            <span className="text-[10px] text-slate-400 font-medium">Or type your own below 👇</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {promptSuggestions.map((prompt, index) => (
              <button
                key={index}
                type="button"
                onClick={() => handlePromptClick(prompt)}
                disabled={isTyping}
                className="text-xs bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 border border-slate-200 hover:border-blue-200 px-3 py-1.5 rounded-full transition disabled:opacity-50 text-left cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        {/* Message Thread */}
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-3 ${
              msg.type === "user" ? "flex-row-reverse" : "flex-row"
            }`}
          >
            {/* Avatar */}
            <div
              className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold ${
                msg.type === "user"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-indigo-100 text-indigo-600 border border-indigo-200"
              }`}
            >
              {msg.type === "user" ? <User size={16} /> : <Bot size={16} />}
            </div>

            {/* Bubble */}
            <div
              className={`max-w-[85%] rounded-2xl px-4.5 py-3.5 text-sm shadow-2xs ${
                msg.type === "user"
                  ? "bg-blue-600 text-white rounded-tr-xs"
                  : "bg-white border border-slate-200 text-slate-800 rounded-tl-xs"
              }`}
            >
              {msg.type === "user" ? (
                <p className="whitespace-pre-wrap">{msg.text}</p>
              ) : (
                <div className="text-slate-800">
                  {renderFormattedMessage(msg.text)}
                </div>
              )}

              {msg.timestamp && (
                <div
                  className={`text-[10px] mt-2 text-right font-medium ${
                    msg.type === "user" ? "text-blue-200" : "text-slate-400"
                  }`}
                >
                  {msg.timestamp}
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-600 border border-indigo-200 flex items-center justify-center shrink-0 mt-0.5">
              <Bot size={16} />
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-xs px-4 py-3 shadow-2xs flex items-center gap-2 text-xs text-slate-500">
              <span>AI Mentor is thinking</span>
              <span className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce [animation-delay:0.4s]"></span>
              </span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Chat Input Bar */}
      <form
        onSubmit={handleSend}
        className="p-3.5 bg-white border-t border-slate-200 flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything (e.g. 'Difference between SQL and NoSQL', 'How to cold email founders')..."
          disabled={isTyping}
          className="flex-1 border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 rounded-xl px-4 py-3 text-sm outline-none transition disabled:bg-slate-50"
        />

        <button
          type="submit"
          disabled={!input.trim() || isTyping}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 text-white disabled:text-slate-400 px-5 py-3 rounded-xl font-semibold text-sm transition flex items-center gap-1.5 shrink-0 shadow-sm cursor-pointer disabled:cursor-not-allowed"
        >
          <span>Send</span>
          <Send size={15} />
        </button>
      </form>
    </div>
  );
}

export default AIMentorChatbot;
