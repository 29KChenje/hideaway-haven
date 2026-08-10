"use client";

import { useState } from "react";

export default function AIConcierge() {

  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<any[]>([]);

  async function sendMessage() {

    if (!message) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", text: message }
    ]);

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message,
      }),
    });
    
    const data = await res.json();
    
    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        text: data.reply,
      },
    ]);

    setMessage("");
  }

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 left-6 bg-yellow-500 p-4 rounded-full z-50"
      >
        🤖
      </button>

      {open && (

        <div className="fixed bottom-24 left-6 w-96 h-[500px] bg-white rounded-xl shadow-xl p-4 z-50">

          <h2 className="font-bold text-xl mb-4">
            Hideaway AI Concierge
          </h2>

          <div className="h-[330px] overflow-y-auto border rounded p-2">

            {messages.map((m, i) => (

              <div
                key={i}
                className={`mb-3 ${
                  m.role === "user"
                    ? "text-right"
                    : "text-left"
                }`}
              >
                <span className="inline-block bg-gray-100 p-2 rounded">
                  {m.text}
                </span>
              </div>

            ))}

          </div>

          <div className="flex gap-2 mt-3">

            <input
              className="border p-2 flex-1 rounded"
              value={message}
              onChange={(e) =>
                setMessage(e.target.value)
              }
            />

            <button
              onClick={sendMessage}
              className="bg-yellow-500 px-4 rounded"
            >
              Send
            </button>

          </div>

        </div>
      )}
    </>
  );
}