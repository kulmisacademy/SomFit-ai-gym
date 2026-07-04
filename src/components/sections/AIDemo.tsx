"use client";

import { useState, useEffect } from "react";
import { Send, Bot, User } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useLanguage } from "@/contexts/LanguageContext";

type Message =
  | { role: "user"; text: string }
  | { role: "ai"; text: string; plan?: { plan: string; items: string[] } };

export function AIDemo() {
  const { t, locale } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([{ role: "ai", text: t.aiDemo.greeting }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setMessages([{ role: "ai", text: t.aiDemo.greeting }]);
    setInput("");
    setLoading(false);
  }, [locale, t.aiDemo.greeting]);

  const getResponse = (text: string) => {
    const lower = text.toLowerCase();
    if (lower.includes("lose") || lower.includes("kg") || lower.includes("lumiy")) return t.aiDemo.plans.lose;
    if (lower.includes("muscle") || lower.includes("muruq")) return t.aiDemo.plans.muscle;
    if (lower.includes("beginner") || lower.includes("bilow")) return t.aiDemo.plans.beginner;
    return t.aiDemo.plans.default;
  };

  const send = (text: string) => {
    if (!text.trim() || loading) return;
    setMessages((p) => [...p, { role: "user", text }]);
    setInput("");
    setLoading(true);
    setTimeout(() => {
      setMessages((p) => [...p, { role: "ai", text: t.aiDemo.response, plan: getResponse(text) }]);
      setLoading(false);
    }, 1200);
  };

  return (
    <section id="ai-coach" className="section gradient-mesh">
      <div className="container-fit max-w-2xl">
        <SectionHeader badge={t.aiDemo.badge} title={t.aiDemo.title} subtitle={t.aiDemo.subtitle} />
        <div className="gym-card overflow-hidden border-primary/20">
          <div className="p-4 border-b border-dark-border flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center">
              <Bot className="w-4 h-4 text-dark" />
            </div>
            <div>
              <p className="font-semibold text-sm">{t.aiDemo.coachName}</p>
              <p className="text-primary text-xs">● {t.common.online}</p>
            </div>
          </div>
          <div className="h-64 overflow-y-auto p-4 space-y-3">
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-2 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === "user" ? "bg-primary/20" : "bg-primary"}`}>
                  {msg.role === "user" ? <User className="w-3.5 h-3.5 text-primary" /> : <Bot className="w-3.5 h-3.5 text-dark" />}
                </div>
                <div className={`max-w-[80%] rounded-xl px-3 py-2 text-sm ${msg.role === "user" ? "bg-primary text-dark" : "bg-dark border border-dark-border text-muted"}`}>
                  {msg.text}
                  {msg.role === "ai" && msg.plan && (
                    <div className="mt-2 space-y-1">
                      <p className="font-semibold text-primary text-xs">{msg.plan.plan}</p>
                      {msg.plan.items.map((item) => <p key={item} className="text-xs">• {item}</p>)}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {loading && <p className="text-xs text-muted animate-pulse">...</p>}
          </div>
          <div className="p-4 border-t border-dark-border">
            <div className="flex flex-wrap gap-1.5 mb-2">
              {t.aiDemo.suggestions.map((s) => (
                <button key={s} onClick={() => send(s)} className="text-xs px-2 py-1 rounded-full chip-gym">
                  {s}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send(input)}
                placeholder={t.aiDemo.placeholder} className="flex-1 input-gym px-3 py-2.5 text-sm" />
              <button onClick={() => send(input)} disabled={loading} className="gym-btn-primary px-4 py-2.5 text-sm">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
