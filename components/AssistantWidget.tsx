"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { MessageCircle, X, Send, ArrowRight, Sparkles } from "lucide-react";

type Message = {
  role: "user" | "assistant";
  content: string;
  link?: string | null;
  linkLabel?: string | null;
  isError?: boolean;
};

const WELCOME: Message = {
  role: "assistant",
  content:
    "Hi! I'm the Xbigly Helpdesk assistant. Ask me anything — like \"my VPN keeps dropping\" or \"how do I get Jira access\" — and I'll help or point you to the right page.",
};

// This site is a static export (output: "export") deployed to GitHub Pages,
// which can't run server code. The assistant's backend runs as a separate
// serverless function instead — see the xbigly-assistant-api project.
// Set NEXT_PUBLIC_ASSISTANT_API_URL at build time to that function's URL,
// e.g. https://xbigly-assistant-api.vercel.app/api/assistant
const ASSISTANT_API_URL =
  process.env.NEXT_PUBLIC_ASSISTANT_API_URL || "/api/assistant";

export default function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading, open]);

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const nextMessages: Message[] = [...messages, { role: "user", content: trimmed }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(ASSISTANT_API_URL, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages
            .filter((m) => !m.isError)
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: data?.error || "Something went wrong. Please try again.",
            isError: true,
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.message,
          link: data.link,
          linkLabel: data.linkLabel,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "I couldn't reach the assistant service. Check your connection and try again.",
          isError: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {open && (
        <div style={styles.panel} role="dialog" aria-label="Xbigly Helpdesk assistant">
          <div style={styles.header}>
            <div style={styles.headerLeft}>
              <div style={styles.headerIcon}>
                <Sparkles size={16} />
              </div>
              <div>
                <div style={styles.headerTitle}>Xbigly Assistant</div>
                <div style={styles.headerSubtitle}>Ask anything about the helpdesk</div>
              </div>
            </div>
            <button
              style={styles.closeButton}
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
            >
              <X size={18} />
            </button>
          </div>

          <div style={styles.messages} ref={scrollRef}>
            {messages.map((m, i) => (
              <div
                key={i}
                style={{
                  ...styles.bubbleRow,
                  justifyContent: m.role === "user" ? "flex-end" : "flex-start",
                }}
              >
                <div
                  style={{
                    ...styles.bubble,
                    ...(m.role === "user" ? styles.bubbleUser : styles.bubbleAssistant),
                    ...(m.isError ? styles.bubbleError : {}),
                  }}
                >
                  {m.content}
                  {m.link && (
                    <button
                      style={styles.linkPill}
                      onClick={() => {
                        setOpen(false);
                        router.push(m.link as string);
                      }}
                    >
                      {m.linkLabel || "Open"} <ArrowRight size={13} strokeWidth={2.5} />
                    </button>
                  )}
                </div>
              </div>
            ))}
            {loading && (
              <div style={{ ...styles.bubbleRow, justifyContent: "flex-start" }}>
                <div style={{ ...styles.bubble, ...styles.bubbleAssistant }}>
                  <span style={styles.typingDots}>
                    <span style={styles.dot} />
                    <span style={{ ...styles.dot, animationDelay: "0.15s" }} />
                    <span style={{ ...styles.dot, animationDelay: "0.3s" }} />
                  </span>
                </div>
              </div>
            )}
          </div>

          <form
            style={styles.inputRow}
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
          >
            <input
              style={styles.input}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a question…"
              aria-label="Message the assistant"
            />
            <button
              type="submit"
              style={styles.sendButton}
              disabled={loading || !input.trim()}
              aria-label="Send message"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}

      <button
        style={styles.fab}
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close assistant" : "Open assistant"}
        className="assistant-fab"
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>

      <style>{`
        @keyframes assistant-typing {
          0%, 60%, 100% { opacity: 0.25; transform: translateY(0); }
          30% { opacity: 1; transform: translateY(-2px); }
        }
        .assistant-fab { transition: transform 0.15s ease, box-shadow 0.15s ease; }
        .assistant-fab:hover { transform: translateY(-2px); box-shadow: 0 12px 28px rgba(22, 60, 54, 0.32); }
      `}</style>
    </>
  );
}

const styles: Record<string, React.CSSProperties> = {
  fab: {
    position: "fixed",
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: "50%",
    background: "#163C36",
    color: "#fff",
    border: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 8px 20px rgba(22, 60, 54, 0.28)",
    cursor: "pointer",
    zIndex: 60,
  },
  panel: {
    position: "fixed",
    bottom: 92,
    right: 24,
    width: 360,
    maxWidth: "calc(100vw - 32px)",
    height: 480,
    maxHeight: "calc(100vh - 140px)",
    background: "#fff",
    borderRadius: 16,
    border: "1px solid #E1E5EA",
    boxShadow: "0 20px 48px rgba(17, 36, 31, 0.22)",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    zIndex: 60,
    fontFamily:
      'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  },
  header: {
    background: "linear-gradient(135deg, #163C36 0%, #275C54 100%)",
    color: "#fff",
    padding: "14px 16px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerLeft: { display: "flex", alignItems: "center", gap: 10 },
  headerIcon: {
    width: 30,
    height: 30,
    borderRadius: 8,
    background: "rgba(255,255,255,0.15)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  headerTitle: { fontSize: 13.5, fontWeight: 700 },
  headerSubtitle: { fontSize: 11.5, color: "rgba(255,255,255,0.75)" },
  closeButton: {
    background: "none",
    border: "none",
    color: "#fff",
    cursor: "pointer",
    display: "flex",
    padding: 4,
  },
  messages: {
    flex: 1,
    overflowY: "auto",
    padding: "16px 14px",
    display: "flex",
    flexDirection: "column",
    gap: 10,
    background: "#F6F7F9",
  },
  bubbleRow: { display: "flex" },
  bubble: {
    maxWidth: "82%",
    padding: "10px 13px",
    borderRadius: 14,
    fontSize: 13.5,
    lineHeight: 1.5,
    display: "flex",
    flexDirection: "column",
    gap: 8,
    whiteSpace: "pre-wrap",
  },
  bubbleAssistant: {
    background: "#fff",
    color: "#11241F",
    border: "1px solid #E1E5EA",
    borderTopLeftRadius: 4,
  },
  bubbleUser: {
    background: "#163C36",
    color: "#fff",
    borderTopRightRadius: 4,
  },
  bubbleError: {
    background: "#F5E8E8",
    border: "1px solid #E9C9C9",
    color: "#7A2E2E",
  },
  linkPill: {
    alignSelf: "flex-start",
    fontSize: 12.5,
    fontWeight: 600,
    color: "#163C36",
    background: "#E6EFEC",
    border: "none",
    borderRadius: 999,
    padding: "6px 12px",
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
  },
  typingDots: { display: "inline-flex", gap: 4, padding: "2px 0" },
  dot: {
    width: 6,
    height: 6,
    borderRadius: "50%",
    background: "#8A9199",
    display: "inline-block",
    animation: "assistant-typing 1s infinite",
  },
  inputRow: {
    display: "flex",
    gap: 8,
    padding: 12,
    borderTop: "1px solid #E1E5EA",
    background: "#fff",
  },
  input: {
    flex: 1,
    border: "1px solid #E1E5EA",
    borderRadius: 999,
    padding: "10px 14px",
    fontSize: 13.5,
    outline: "none",
    fontFamily: "inherit",
  },
  sendButton: {
    width: 38,
    height: 38,
    borderRadius: "50%",
    border: "none",
    background: "#163C36",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    flexShrink: 0,
  },
};
