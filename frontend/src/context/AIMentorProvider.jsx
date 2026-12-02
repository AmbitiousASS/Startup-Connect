import { useState, useRef, useEffect } from "react";
import AIMentorContext from "./AIMentorContext";
import { getMentorAnswer, generateSmartResponse } from "../services/aiMentorService";

const initialWelcomeMessage = {
  id: 1,
  type: "ai",
  text: "👋 Hi there! I'm your **AI Career Mentor**.\n\nI can help you review your resume, practice technical & behavioral interview questions, architect modern tech stacks, and navigate startup internships. What would you like to explore today?",
  timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
};

function AIMentorProvider({ children }) {
  const [messages, setMessages] = useState([initialWelcomeMessage]);
  const [isTyping, setIsTyping] = useState(false);
  const [isConfigModalOpen, setIsConfigModalOpen] = useState(false);

  // Load configuration from localStorage or environment variables
  const envGeminiKey = import.meta.env.VITE_GEMINI_API_KEY || "";
  const envOpenaiKey = import.meta.env.VITE_OPENAI_API_KEY || "";

  const [geminiApiKey, setGeminiApiKey] = useState(() => {
    return localStorage.getItem("startupConnectGeminiApiKey") || envGeminiKey;
  });

  const [openaiApiKey, setOpenaiApiKey] = useState(() => {
    return localStorage.getItem("startupConnectOpenAiApiKey") || envOpenaiKey;
  });

  const [provider, setProvider] = useState(() => {
    const saved = localStorage.getItem("startupConnectAiProvider");
    if (saved) return saved;
    if (envGeminiKey) return "gemini";
    if (envOpenaiKey) return "openai";
    return "builtin";
  });

  const [geminiModel, setGeminiModel] = useState(() => {
    return localStorage.getItem("startupConnectGeminiModel") || "gemini-1.5-flash";
  });

  const [openaiModel, setOpenaiModel] = useState(() => {
    return localStorage.getItem("startupConnectOpenAiModel") || "gpt-4o-mini";
  });

  const streamingIntervalRef = useRef(null);

  useEffect(() => {
    return () => {
      if (streamingIntervalRef.current) {
        clearInterval(streamingIntervalRef.current);
      }
    };
  }, []);

  async function askMentor(question) {
    if (!question || !question.trim() || isTyping) return;

    if (streamingIntervalRef.current) {
      clearInterval(streamingIntervalRef.current);
      streamingIntervalRef.current = null;
    }

    const trimmedQuestion = question.trim();
    const userMessage = {
      id: Date.now(),
      type: "user",
      text: trimmedQuestion,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    const aiMessageId = Date.now() + 1;
    const timestamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    // Active key & model
    const activeApiKey = provider === "gemini" ? geminiApiKey : openaiApiKey;
    const activeModel = provider === "gemini" ? geminiModel : openaiModel;

    let fullResponse = "";

    try {
      fullResponse = await getMentorAnswer({
        prompt: trimmedQuestion,
        conversationHistory: messages,
        provider,
        apiKey: activeApiKey,
        model: activeModel,
      });
    } catch (apiError) {
      console.warn("AI Provider Error:", apiError);
      // Fallback to our rich dynamic semantic career engine
      const fallbackAnswer = generateSmartResponse(trimmedQuestion);
      fullResponse =
        `⚠️ *Notice: ${provider === "gemini" ? "Gemini" : "OpenAI"} API call encountered an issue (${apiError.message || "Connection error"}). Answering with Built-in AI Mentor Engine:*\n\n` +
        fallbackAnswer;
    }

    // Add placeholder AI message
    setMessages((prev) => [
      ...prev,
      {
        id: aiMessageId,
        type: "ai",
        text: "",
        timestamp,
      },
    ]);

    // Stream the words smoothly (ChatGPT/Gemini real-time typing effect)
    const words = fullResponse.split(" ");
    let currentWordIndex = 0;
    const wordsPerStep = words.length > 200 ? 5 : 3;

    streamingIntervalRef.current = setInterval(() => {
      currentWordIndex += wordsPerStep;
      const currentChunk = words.slice(0, currentWordIndex).join(" ");

      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === aiMessageId ? { ...msg, text: currentChunk } : msg
        )
      );

      if (currentWordIndex >= words.length) {
        clearInterval(streamingIntervalRef.current);
        streamingIntervalRef.current = null;
        setIsTyping(false);
      }
    }, 20);
  }

  function clearChat() {
    if (streamingIntervalRef.current) {
      clearInterval(streamingIntervalRef.current);
      streamingIntervalRef.current = null;
    }
    setMessages([initialWelcomeMessage]);
    setIsTyping(false);
  }

  return (
    <AIMentorContext.Provider
      value={{
        messages,
        isTyping,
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
      }}
    >
      {children}
    </AIMentorContext.Provider>
  );
}

export default AIMentorProvider;