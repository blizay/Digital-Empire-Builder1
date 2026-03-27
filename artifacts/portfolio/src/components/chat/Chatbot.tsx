import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Loader2, Bot, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useSubmitChatMessage } from "@workspace/api-client-react";

type Message = {
  id: string;
  role: "user" | "assistant";
  text: string;
};

const QUICK_REPLIES = [
  "What services do you offer?",
  "Tell me about your portfolio",
  "How much does it cost?",
  "Book a consultation",
  "SEO services",
  "PPC advertising",
];

function renderText(text: string) {
  const lines = text.split("\n");
  return (
    <>
      {lines.map((line, i) => {
        if (!line.trim()) return <br key={i} />;
        const parts = line.split(/\*\*(.+?)\*\*/g);
        return (
          <span key={i} className="block leading-relaxed">
            {parts.map((part, j) =>
              j % 2 === 1 ? (
                <strong key={j} className="font-semibold">
                  {part}
                </strong>
              ) : (
                <span key={j}>{part}</span>
              )
            )}
          </span>
        );
      })}
    </>
  );
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      text: "Hi! 👋 I'm **Chris AI** — Christopher's digital marketing assistant.\n\nI can help you learn about services, past projects, pricing, or book a free consultation.\n\nWhat can I help you with today?",
    },
  ]);
  const [showQuickReplies, setShowQuickReplies] = useState(true);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { mutateAsync: sendMessage, isPending } = useSubmitChatMessage();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [messages, isOpen]);

  const sendMsg = async (text: string) => {
    const userMsg = text.trim();
    if (!userMsg || isPending) return;

    setInput("");
    setShowQuickReplies(false);

    const newMessages: Message[] = [
      ...messages,
      { id: Date.now().toString(), role: "user", text: userMsg },
    ];
    setMessages(newMessages);

    try {
      const res = await sendMessage({ data: { message: userMsg } });
      setMessages([
        ...newMessages,
        { id: (Date.now() + 1).toString(), role: "assistant", text: res.reply },
      ]);
    } catch {
      setMessages([
        ...newMessages,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          text: "Sorry, I'm having trouble connecting right now. Please try again or contact Christopher directly at +2348166032291 on WhatsApp!",
        },
      ]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMsg(input);
  };

  return (
    <>
      {/* Floating Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-4 md:right-8 z-50 bg-primary-gradient p-4 rounded-full shadow-2xl shadow-primary/40 text-white hover:-translate-y-1 transition-transform"
            aria-label="Open chat"
          >
            <MessageSquare size={26} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed bottom-6 right-4 md:right-8 z-50 w-[calc(100vw-2rem)] md:w-[400px] bg-card rounded-2xl shadow-2xl border border-border overflow-hidden flex flex-col"
            style={{ height: "min(540px, 85vh)" }}
          >
            {/* Header */}
            <div className="bg-primary-gradient p-4 text-white flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-3">
                <div className="bg-white/20 p-2 rounded-full backdrop-blur-sm relative">
                  <Bot size={18} />
                  <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-white" />
                </div>
                <div>
                  <h3 className="font-bold text-sm leading-tight">Chris AI</h3>
                  <p className="text-xs text-white/75 flex items-center gap-1">
                    <Sparkles size={10} /> CBAMarketing Assistant
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/80 hover:text-white hover:bg-white/15 p-2 rounded-full transition-colors"
                aria-label="Close chat"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-muted/30">
              {messages.map((msg) => (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={msg.id}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} gap-2`}
                >
                  {msg.role === "assistant" && (
                    <div className="w-7 h-7 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0 mt-1">
                      <Bot size={14} className="text-primary" />
                    </div>
                  )}
                  <div
                    className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-sm shadow-sm ${
                      msg.role === "user"
                        ? "bg-primary text-primary-foreground rounded-tr-sm"
                        : "bg-card border border-border rounded-tl-sm text-foreground"
                    }`}
                  >
                    {renderText(msg.text)}
                  </div>
                </motion.div>
              ))}

              {/* Typing indicator */}
              {isPending && (
                <div className="flex justify-start gap-2">
                  <div className="w-7 h-7 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0">
                    <Bot size={14} className="text-primary" />
                  </div>
                  <div className="bg-card border border-border rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm flex items-center gap-1.5">
                    {[0, 0.15, 0.3].map((delay, i) => (
                      <motion.span
                        key={i}
                        className="w-2 h-2 rounded-full bg-muted-foreground/50"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ repeat: Infinity, duration: 0.7, delay }}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            <AnimatePresence>
              {showQuickReplies && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="px-4 pb-2 pt-3 border-t border-border bg-background flex-shrink-0"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                    Quick Questions
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_REPLIES.map((q) => (
                      <button
                        key={q}
                        onClick={() => sendMsg(q)}
                        className="text-xs px-3 py-1.5 rounded-full border border-primary/30 text-primary hover:bg-primary hover:text-white transition-all font-medium"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Input */}
            <div className="p-3 bg-background border-t border-border flex-shrink-0">
              <form onSubmit={handleSubmit} className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask me anything…"
                  className="flex-1 pl-4 pr-3 py-2.5 bg-muted border border-transparent focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-full text-sm transition-all outline-none"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isPending}
                  className="p-2.5 bg-primary-gradient text-white rounded-full disabled:opacity-40 disabled:cursor-not-allowed hover:scale-105 transition-transform flex-shrink-0"
                  aria-label="Send"
                >
                  <Send size={15} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
