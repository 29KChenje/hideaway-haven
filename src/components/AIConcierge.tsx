"use client";

import { FormEvent, useRef, useState } from "react";

const welcomeMessage =
  "Hello! I’m Hideaway Haven’s AI concierge. I can help with room options, amenities, tours, airport transfers, and the booking process.";

export default function AIConcierge() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [messages, setMessages] = useState<Array<{ role: "user" | "assistant"; text: string }>>([
    { role: "assistant", text: welcomeMessage },
  ]);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const quickQuestions = [
    "What rooms do you offer?",
    "Do you offer breakfast?",
    "Do you provide airport transfers?",
    "What attractions are nearby?",
    "How do I book?",
    "What tours do you recommend?",
  ];

  async function sendMessage() {
    const trimmedMessage = message.trim();

    if (!trimmedMessage || isSending) return;

    const userMessage = trimmedMessage;
    setMessage("");
    setError(null);
    setMessages((prev) => [...prev, { role: "user", text: userMessage }]);
    setIsSending(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage }),
      });

      const data = await res.json();

      if (!res.ok || !data?.success) {
        if (data?.reply) {
          setMessages((prev) => [...prev, { role: "assistant", text: data.reply }]);
        } else {
          throw new Error(data?.error || "AI Concierge is temporarily unavailable.");
        }
      } else {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", text: data.reply || "I’m here to help you plan your Hideaway Haven stay." },
        ]);
      }
    } catch (err) {
      const messageText = err instanceof Error ? err.message : "AI Concierge is temporarily unavailable.";
      setError(messageText);
      setMessages((prev) => [...prev, { role: "assistant", text: messageText }]);
    } finally {
      setIsSending(false);
      // scroll to bottom
      setTimeout(() => {
        if (containerRef.current) containerRef.current.scrollTop = containerRef.current.scrollHeight;
      }, 50);
    }
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    void sendMessage();
  }

  return (
    <>
      <button
        type="button"
        aria-label="Open Hideaway AI Concierge"
        onClick={() => setOpen((current) => !current)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-yellow-500 text-2xl shadow-lg transition hover:scale-105"
      >
        🤖
      </button>

      {open && (
        <div className="fixed bottom-24 right-4 z-50 w-[min(96vw,420px)] max-h-[92vh] rounded-2xl border border-gray-200 bg-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3">
            <h2 className="text-lg font-bold text-gray-900">Hideaway AI Concierge</h2>
            <button
              type="button"
              aria-label="Close chat"
              onClick={() => setOpen(false)}
              className="rounded-full px-2 py-1 text-sm text-gray-600 hover:bg-gray-100"
            >
              ✕
            </button>
          </div>

          <div className="flex h-[72vh] max-h-[72vh] flex-col px-4 py-3">
            <div ref={containerRef} className="mb-3 flex-1 overflow-y-auto rounded-lg bg-gray-50 p-3">
              {messages.map((item, index) => (
                <div key={`${item.role}-${index}`} className={`mb-3 ${item.role === "user" ? "text-right" : "text-left"}`}>
                  <span
                    className={`inline-block max-w-[85%] rounded-xl px-3 py-2 text-sm ${
                      item.role === "user" ? "bg-haven text-white" : "bg-white text-gray-700 shadow-sm"
                    }`}
                  >
                    {item.text}
                  </span>
                </div>
              ))}
            </div>

            <div className="mb-3 flex flex-wrap gap-2">
              {quickQuestions.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => {
                    setMessage(q);
                    void sendMessage();
                  }}
                  className="rounded bg-white px-3 py-1 text-xs text-gray-700 shadow-sm"
                >
                  {q}
                </button>
              ))}
            </div>

            {error && <div className="mb-3 rounded border border-red-200 bg-red-50 p-2 text-xs text-red-700">{error}</div>}

            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Ask about rooms, tours, or booking..."
                className="flex-1 rounded border border-gray-300 p-2 text-sm outline-none focus:border-haven"
              />
              <button
                type="submit"
                disabled={isSending || !message.trim()}
                className="rounded bg-yellow-500 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
              >
                {isSending ? "Sending..." : "Send"}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
