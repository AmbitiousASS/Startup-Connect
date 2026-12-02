import { useState } from "react";
import {
  X,
  KeyRound,
  Sparkles,
  Cpu,
  Check,
  AlertCircle,
  ExternalLink,
  Eye,
  EyeOff,
  CheckCircle2,
} from "lucide-react";
import { testConnection } from "../../services/aiMentorService";

function AIMentorConfigModal({
  isOpen,
  onClose,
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
}) {
  const [showKey, setShowKey] = useState(false);
  const [testingStatus, setTestingStatus] = useState(null); // { loading: boolean, success: boolean, message: string }
  const [tempGeminiKey, setTempGeminiKey] = useState(geminiApiKey);
  const [tempOpenaiKey, setTempOpenaiKey] = useState(openaiApiKey);
  const [tempProvider, setTempProvider] = useState(provider);
  const [tempGeminiModel, setTempGeminiModel] = useState(geminiModel);
  const [tempOpenaiModel, setTempOpenaiModel] = useState(openaiModel);

  if (!isOpen) return null;

  async function handleTestConnection() {
    setTestingStatus({ loading: true, message: "Testing connection..." });

    const key = tempProvider === "gemini" ? tempGeminiKey : tempOpenaiKey;
    const model = tempProvider === "gemini" ? tempGeminiModel : tempOpenaiModel;

    const result = await testConnection(tempProvider, key, model);

    setTestingStatus({
      loading: false,
      success: result.success,
      message: result.message,
    });
  }

  function handleSave() {
    setProvider(tempProvider);
    setGeminiApiKey(tempGeminiKey);
    setOpenaiApiKey(tempOpenaiKey);
    setGeminiModel(tempGeminiModel);
    setOpenaiModel(tempOpenaiModel);

    // Save to localStorage
    try {
      localStorage.setItem("startupConnectAiProvider", tempProvider);
      localStorage.setItem("startupConnectGeminiApiKey", tempGeminiKey);
      localStorage.setItem("startupConnectOpenAiApiKey", tempOpenaiKey);
      localStorage.setItem("startupConnectGeminiModel", tempGeminiModel);
      localStorage.setItem("startupConnectOpenAiModel", tempOpenaiModel);
    } catch (e) {
      console.error("Failed to save AI config to localStorage", e);
    }

    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-6 py-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
              <Cpu size={20} className="text-white" />
            </div>
            <div>
              <h3 className="font-bold text-lg leading-snug">AI Engine & API Settings</h3>
              <p className="text-xs text-blue-100">Configure real Gemini or ChatGPT intelligence</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-5 text-sm">
          {/* Provider Selection */}
          <div>
            <label className="font-bold text-slate-800 block mb-2">Select AI Model Provider:</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => {
                  setTempProvider("gemini");
                  setTestingStatus(null);
                }}
                className={`p-3 rounded-2xl border text-left flex flex-col justify-between transition cursor-pointer ${
                  tempProvider === "gemini"
                    ? "border-blue-600 bg-blue-50/50 ring-2 ring-blue-500/20 text-blue-900 font-bold"
                    : "border-slate-200 hover:bg-slate-50 text-slate-700"
                }`}
              >
                <span className="text-xs font-semibold flex items-center gap-1">
                  <Sparkles size={13} className="text-amber-500" />
                  Gemini API
                </span>
                <span className="text-[10px] text-emerald-600 font-medium mt-1">Free Tier ✓</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setTempProvider("openai");
                  setTestingStatus(null);
                }}
                className={`p-3 rounded-2xl border text-left flex flex-col justify-between transition cursor-pointer ${
                  tempProvider === "openai"
                    ? "border-blue-600 bg-blue-50/50 ring-2 ring-blue-500/20 text-blue-900 font-bold"
                    : "border-slate-200 hover:bg-slate-50 text-slate-700"
                }`}
              >
                <span className="text-xs font-semibold flex items-center gap-1">
                  🤖 ChatGPT
                </span>
                <span className="text-[10px] text-slate-500 font-medium mt-1">OpenAI Key</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setTempProvider("builtin");
                  setTestingStatus(null);
                }}
                className={`p-3 rounded-2xl border text-left flex flex-col justify-between transition cursor-pointer ${
                  tempProvider === "builtin"
                    ? "border-blue-600 bg-blue-50/50 ring-2 ring-blue-500/20 text-blue-900 font-bold"
                    : "border-slate-200 hover:bg-slate-50 text-slate-700"
                }`}
              >
                <span className="text-xs font-semibold flex items-center gap-1">
                  🧠 Smart Engine
                </span>
                <span className="text-[10px] text-blue-600 font-medium mt-1">Keyless</span>
              </button>
            </div>
          </div>

          {/* Provider Specific Settings */}
          {tempProvider === "gemini" && (
            <div className="space-y-4 animate-in fade-in">
              <div className="bg-blue-50/70 border border-blue-200 rounded-2xl p-4 text-xs text-blue-900 space-y-1.5">
                <div className="font-bold flex items-center gap-1.5 text-blue-700">
                  <Sparkles size={14} />
                  How to get your free Gemini API Key:
                </div>
                <p>
                  1. Visit Google AI Studio (100% free with any Google account).
                </p>
                <p>
                  2. Click <strong>"Create API key"</strong> and copy it here.
                </p>
                <a
                  href="https://aistudio.google.com/app/apikey"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-blue-600 hover:underline pt-1"
                >
                  <span>Open Google AI Studio</span>
                  <ExternalLink size={12} />
                </a>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1.5 text-xs">
                  Gemini API Key:
                </label>
                <div className="relative flex items-center">
                  <input
                    type={showKey ? "text" : "password"}
                    value={tempGeminiKey}
                    onChange={(e) => setTempGeminiKey(e.target.value)}
                    placeholder="AIzaSy..."
                    className="w-full border border-slate-200 focus:border-blue-500 rounded-xl px-4 py-2.5 text-xs font-mono pr-10 outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowKey(!showKey)}
                    className="absolute right-3 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showKey ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1.5 text-xs">
                  Model Version:
                </label>
                <select
                  value={tempGeminiModel}
                  onChange={(e) => setTempGeminiModel(e.target.value)}
                  className="w-full border border-slate-200 focus:border-blue-500 rounded-xl px-3 py-2 text-xs bg-white text-slate-800 outline-none"
                >
                  <option value="gemini-1.5-flash">gemini-1.5-flash (Recommended • Ultra Fast)</option>
                  <option value="gemini-2.0-flash">gemini-2.0-flash (Next Generation)</option>
                  <option value="gemini-1.5-pro">gemini-1.5-pro (Deep Reasoning)</option>
                </select>
              </div>
            </div>
          )}

          {tempProvider === "openai" && (
            <div className="space-y-4 animate-in fade-in">
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs text-slate-700 space-y-1.5">
                <div className="font-bold flex items-center gap-1.5 text-slate-900">
                  <KeyRound size={14} />
                  OpenAI API Key (ChatGPT):
                </div>
                <p>
                  Enter your personal secret key from the OpenAI Developer Platform.
                </p>
                <a
                  href="https://platform.openai.com/api-keys"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-blue-600 hover:underline pt-1"
                >
                  <span>Open OpenAI API Keys</span>
                  <ExternalLink size={12} />
                </a>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1.5 text-xs">
                  OpenAI API Key:
                </label>
                <div className="relative flex items-center">
                  <input
                    type={showKey ? "text" : "password"}
                    value={tempOpenaiKey}
                    onChange={(e) => setTempOpenaiKey(e.target.value)}
                    placeholder="sk-..."
                    className="w-full border border-slate-200 focus:border-blue-500 rounded-xl px-4 py-2.5 text-xs font-mono pr-10 outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowKey(!showKey)}
                    className="absolute right-3 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showKey ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1.5 text-xs">
                  Model:
                </label>
                <select
                  value={tempOpenaiModel}
                  onChange={(e) => setTempOpenaiModel(e.target.value)}
                  className="w-full border border-slate-200 focus:border-blue-500 rounded-xl px-3 py-2 text-xs bg-white text-slate-800 outline-none"
                >
                  <option value="gpt-4o-mini">gpt-4o-mini (Fast & Intelligent)</option>
                  <option value="gpt-4o">gpt-4o (Frontier Model)</option>
                  <option value="gpt-3.5-turbo">gpt-3.5-turbo</option>
                </select>
              </div>
            </div>
          )}

          {tempProvider === "builtin" && (
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs text-slate-700 space-y-2 animate-in fade-in">
              <div className="font-bold text-slate-900 flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-emerald-600" />
                Zero-Configuration Smart Career Engine
              </div>
              <p className="leading-relaxed">
                Uses our dynamic, full-spectrum semantic career intelligence engine. It understands code stacks (React, Python, Go, Docker, SQL, APIs, DSA), startup interview patterns, cold emails, and salary negotiation without requiring any external keys.
              </p>
            </div>
          )}

          {/* Testing Status Feedback */}
          {testingStatus && (
            <div
              className={`p-3 rounded-xl text-xs flex items-center gap-2 ${
                testingStatus.loading
                  ? "bg-slate-100 text-slate-700"
                  : testingStatus.success
                  ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                  : "bg-rose-50 text-rose-800 border border-rose-200"
              }`}
            >
              {testingStatus.loading ? (
                <span className="w-3.5 h-3.5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></span>
              ) : testingStatus.success ? (
                <Check size={16} className="text-emerald-600 shrink-0" />
              ) : (
                <AlertCircle size={16} className="text-rose-600 shrink-0" />
              )}
              <span className="leading-tight">{testingStatus.message}</span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
          {tempProvider !== "builtin" ? (
            <button
              type="button"
              onClick={handleTestConnection}
              disabled={testingStatus?.loading}
              className="text-xs font-bold text-blue-600 hover:text-blue-800 px-3 py-2 rounded-xl hover:bg-blue-50 transition cursor-pointer"
            >
              Test Connection
            </button>
          ) : (
            <div></div>
          )}

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200 rounded-xl transition cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleSave}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition shadow-sm cursor-pointer"
            >
              Save & Apply
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AIMentorConfigModal;
