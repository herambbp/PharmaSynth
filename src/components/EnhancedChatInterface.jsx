import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  Sparkles,
  ArrowRight,
  Zap,
  TrendingUp,
  Activity,
  Upload,
} from "lucide-react";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";
import AgentActivityPanel from "./AgentActivityPanel";
import OpportunityCard from "./OpportunityCard";
import StatsBar from "./StatsBar";
import { mockResponses, systemMessages } from "../data/mockResponses";
import { cn } from "../utils/cn";
import ComparisonCard from "./ComparisonCard";
import DocumentUploadModal from "./DocumentUploadModal";

export default function EnhancedChatInterface() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: systemMessages.greeting,
      isUser: false,
      timestamp: new Date().toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
      }),
    },
  ]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [agentsActive, setAgentsActive] = useState(false);
  const [currentAgents, setCurrentAgents] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [stats, setStats] = useState({
    queries: 0,
    opportunities: 0,
    avgScore: 0,
  });
  const [showUploadModal, setShowUploadModal] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isThinking]);

  const handleSend = async (text = input) => {
    if (!text.trim()) return;

    setShowSuggestions(false);

    const userMessage = {
      id: Date.now(),
      text: text,
      isUser: true,
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    setIsThinking(true);

    const responseKey = Object.keys(mockResponses).find(
      (key) =>
        text.toLowerCase().includes(key.toLowerCase()) ||
        key.toLowerCase().includes(text.toLowerCase())
    );

    if (responseKey) {
      const response = mockResponses[responseKey];

      setTimeout(() => {
        setAgentsActive(true);
        setCurrentAgents(response.agents);
      }, 500);

      await new Promise((resolve) =>
        setTimeout(resolve, response.thinking_time)
      );

      setIsThinking(false);
      setAgentsActive(false);

      const aiMessage = {
        id: Date.now() + 1,
        text: "",
        isUser: false,
        timestamp: new Date().toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
        }),
        data: response.response,
      };
      setMessages((prev) => [...prev, aiMessage]);

      // Update stats
      setStats((prev) => ({
        queries: prev.queries + 1,
        opportunities:
          prev.opportunities +
          (response.response.type === "opportunity" ? 1 : 0),
        avgScore: response.response.score || prev.avgScore,
      }));
    } else {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setIsThinking(false);

      const fallbackMessage = {
        id: Date.now() + 1,
        text: "I understand you're exploring that topic. For this demo, try one of the suggested queries to see the full capabilities of PharmaSynth AI.",
        isUser: false,
        timestamp: new Date().toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
        }),
      };
      setMessages((prev) => [...prev, fallbackMessage]);
      setShowSuggestions(true);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex h-screen bg-neutral-50 relative overflow-hidden">
      {/* Ambient background */}
      <div className="ambient-background" />

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col relative z-10">
        {/* Premium Header */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="glass border-b border-neutral-200/50 backdrop-blur-xl px-6 py-4 shadow-soft sticky top-0 z-20"
        >
          <div className="max-w-5xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-4">
              {/* Logo with gradient */}
              <motion.div
                whileHover={{ scale: 1.05, rotate: 5 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary-400 to-primary-600 rounded-2xl blur-lg opacity-40" />
                <div className="relative w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center shadow-glow">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
              </motion.div>

              <div>
                <h1 className="text-2xl font-heading font-bold gradient-text">
                  PharmaSynth AI
                </h1>
                <p className="text-xs text-neutral-600 font-medium tracking-wide">
                  Pharmaceutical Innovation Discovery Platform
                </p>
              </div>
            </div>

            {/* Status indicator */}
            <div className="flex items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowUploadModal(true)}
                className="px-4 py-2 bg-accent-100 text-accent-700 rounded-lg text-sm font-medium hover:bg-accent-200 transition-colors flex items-center gap-2"
              >
                <Upload className="w-4 h-4" />
                Upload Docs
              </motion.button>

              <div className="flex items-center gap-2 px-3 py-1.5 bg-success/10 rounded-full border border-success/20">
                <span className="status-dot bg-success-500" />
                <span className="text-xs font-semibold text-success-700">
                  System Active
                </span>
              </div>

              <StatsBar stats={stats} />
            </div>
          </div>
        </motion.div>
        {/* Messages Container with scroll fade */}
        <div className="flex-1 overflow-y-auto custom-scrollbar px-6 py-6 relative">
          <div className="max-w-5xl mx-auto space-y-6">
            <AnimatePresence mode="popLayout">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                >
                  {message.text && (
                    <MessageBubble message={message} isUser={message.isUser} />
                  )}

                  {message.data && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.2,
                        type: "spring",
                        stiffness: 300,
                      }}
                      className="mt-4"
                    >
                      {message.data.type === "comparison" ? (
                        <ComparisonCard data={message.data} />
                      ) : (
                        <OpportunityCard data={message.data} />
                      )}
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {isThinking && <TypingIndicator />}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Enhanced Suggestions */}
        <AnimatePresence>
          {showSuggestions && !isThinking && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="px-6 pb-4"
            >
              <div className="max-w-5xl mx-auto">
                <div className="flex items-center gap-2 mb-3">
                  <Zap className="w-4 h-4 text-accent-500" />
                  <p className="text-xs text-neutral-700 font-semibold uppercase tracking-wider">
                    Quick Start
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {systemMessages.suggestions.map((suggestion, idx) => (
                    <motion.button
                      key={idx}
                      onClick={() => handleSend(suggestion)}
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      className={cn(
                        "px-4 py-3 glass rounded-xl text-sm text-left",
                        "text-neutral-700 hover:text-primary-700",
                        "border border-neutral-200/50 hover:border-primary-300",
                        "transition-all duration-200 shadow-soft hover:shadow-medium",
                        "group relative overflow-hidden"
                      )}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-primary-50 to-accent-50 opacity-0 group-hover:opacity-100 transition-opacity" />
                      <div className="relative flex items-start justify-between gap-2">
                        <span className="flex-1 font-medium">{suggestion}</span>
                        <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1 flex-shrink-0 mt-0.5" />
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Premium Input Area */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="glass border-t border-neutral-200/50 backdrop-blur-xl px-6 py-4 shadow-soft"
        >
          <div className="max-w-5xl mx-auto flex gap-3">
            <div className="flex-1 relative group">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Describe your pharmaceutical innovation needs..."
                className={cn(
                  "w-full px-5 py-4 pr-12",
                  "bg-white border-2 border-neutral-200",
                  "rounded-2xl text-sm",
                  "focus:border-primary-400 focus:outline-none focus:ring-4 focus:ring-primary-100",
                  "transition-all duration-200",
                  "placeholder:text-neutral-400",
                  "group-hover:border-neutral-300",
                  "disabled:opacity-50 disabled:cursor-not-allowed"
                )}
                disabled={isThinking}
              />
              {input && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute right-4 top-1/2 -translate-y-1/2"
                >
                  <Activity className="w-5 h-5 text-primary-400 animate-pulse" />
                </motion.div>
              )}
            </div>

            <motion.button
              onClick={() => handleSend()}
              disabled={isThinking || !input.trim()}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={cn(
                "px-8 py-4 rounded-2xl font-semibold text-sm",
                "bg-gradient-to-r from-primary-500 to-primary-600",
                "text-white shadow-medium hover:shadow-hard",
                "transition-all duration-200",
                "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100",
                "flex items-center gap-2 relative overflow-hidden group"
              )}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-primary-700 opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative">Send</span>
              <Send className="w-4 h-4 relative group-hover:translate-x-0.5 transition-transform" />
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Enhanced Right Sidebar */}
      <div className="w-96 border-l border-neutral-200/50 glass backdrop-blur-xl overflow-y-auto custom-scrollbar relative z-[5]">
        <div className="w-96 border-l border-neutral-200/50 glass backdrop-blur-xl overflow-y-auto custom-scrollbar relative z-[5]">
          <div className="sticky top-0 bg-white/80 backdrop-blur-sm border-b border-neutral-200/50 px-6 py-4 z-[5]">
            <h3 className="font-heading font-bold text-neutral-900 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary-500" />
              Live Intelligence
            </h3>
          </div>

          <div className="p-6">
            <AgentActivityPanel
              agents={currentAgents}
              isActive={agentsActive}
            />

            {!agentsActive && currentAgents.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-6 space-y-6"
              >
                <div className="premium-card p-5">
                  <h4 className="font-heading font-bold text-neutral-900 mb-3 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-accent-500" />
                    AI Capabilities
                  </h4>
                  <div className="space-y-3 text-sm">
                    {[
                      { icon: "🧬", text: "Clinical trial deep-dive" },
                      { icon: "⚖️", text: "IP landscape analysis" },
                      { icon: "📊", text: "Market intelligence" },
                      { icon: "🔬", text: "Scientific synthesis" },
                      { icon: "🌐", text: "Trade data insights" },
                      { icon: "📄", text: "Professional reports" },
                    ].map((item, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex items-center gap-3 text-neutral-700"
                      >
                        <span className="text-lg">{item.icon}</span>
                        <span>{item.text}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Upload Modal */}
      <DocumentUploadModal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
      />
    </div>
  );
}
