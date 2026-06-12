import React, { useState, useRef, useEffect } from "react";
import { Send, Sparkles, MessageCircle, RefreshCw, AlertCircle, Heart } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface AiAssistantProps {
  userBudget?: number;
  weddingDate?: string;
  beautyPreference?: string;
}

export default function AiAssistant({ userBudget, weddingDate, beautyPreference }: AiAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Namaste! I am your Alankara Royal Bridal Assistant. Tell me about your dream wedding motif, and I will recommend custom skincare rituals and match you with elite makeup and mehendi artists in Delhi NCR.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [tipIndex, setTipIndex] = useState(0);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const tips = [
    "Start double-cleansing 6 months before your primary venue.",
    "Book Meera Sakhrani for High-Definition royal red contours.",
    "Schedule your Amatrra Spa massage 3 days prior for deep serenity.",
    "Opt for dewy hydration formulas if wedding is in dry winters.",
  ];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setLoading(true);

    try {
      const response = await fetch("/api/ai-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, { role: "user", content: userMsg }].slice(-6), // Send last few messages
          userPreferences: {
            budget: userBudget,
            weddingDate: weddingDate,
            skinPreference: beautyPreference,
          },
        }),
      });
      const data = await response.json();
      if (data.success) {
        setMessages((prev) => [...prev, { role: "assistant", content: data.response }]);
      } else {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: data.response || "I had a trace of connection flutter, but Meera Sakhrani is highly recommended!" },
        ]);
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Our premium connection stream represents a royal delay, but let's proceed with choosing high-density matte looks!" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl border border-rose-gold/20 overflow-hidden shadow-xs">
      {/* Header */}
      <div className="bg-gradient-to-r from-luxury-red to-luxury-red-dark p-4 text-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="text-champagne-gold animate-pulse" size={18} />
          <div>
            <h4 className="font-serif text-sm tracking-widest uppercase">Alankara AI Concierge</h4>
            <p className="text-[10px] text-champagne-gold/80 italic">Personalized Royal Style Guide</p>
          </div>
        </div>
        <button 
          onClick={() => setTipIndex((prev) => (prev + 1) % tips.length)}
          className="text-white hover:text-champagne-gold transition-colors"
          title="Next Tip"
        >
          <RefreshCw size={13} className="animate-spin-slow" />
        </button>
      </div>

      {/* Tip Ticker */}
      <div className="bg-soft-blush/60 px-4 py-2 border-b border-[#D4AF37]/10 flex items-center gap-2 text-[11px] text-luxury-red">
        <Heart size={10} className="fill-luxury-red flex-shrink-0" />
        <span className="font-medium italic truncate">Tip of the day: "{tips[tipIndex]}"</span>
      </div>

      {/* Messages */}
      <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-4 bg-pearl-white/50">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs inline-block leading-relaxed shadow-xs ${
                m.role === "user"
                  ? "bg-rose-gold/20 text-luxury-red-dark rounded-br-none font-medium border border-rose-gold/30"
                  : "bg-white text-zinc-800 rounded-bl-none border border-zinc-100"
              }`}
            >
              {m.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white text-zinc-400 rounded-2xl rounded-bl-none px-4 py-2 text-xs border border-zinc-100 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-luxury-red rounded-full animate-bounce" />
              <span className="w-1.5 h-1.5 bg-luxury-red rounded-full animate-bounce [animation-delay:0.2s]" />
              <span className="w-1.5 h-1.5 bg-luxury-red rounded-full animate-bounce [animation-delay:0.4s]" />
              <span className="italic text-[10px]">Curating matches...</span>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input Form */}
      <form onSubmit={handleSend} className="p-3 border-t border-rose-gold/20 bg-white flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about skincare, custom lipstick shades..."
          className="flex-1 bg-zinc-50 text-xs px-3 py-2 rounded-xl border border-rose-gold/20 focus:border-luxury-red focus:outline-hidden text-zinc-800"
        />
        <button
          type="submit"
          className="bg-luxury-red text-white p-2 rounded-xl hover:bg-luxury-red-dark transition-colors flex items-center justify-center cursor-pointer h-9 w-9"
        >
          <Send size={14} />
        </button>
      </form>
    </div>
  );
}
