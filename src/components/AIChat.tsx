import { useEffect, useState } from "react";
import { askAI } from "../ai/aiService";
import { useNavigate } from "react-router-dom";

export default function AIChat() {
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState("");
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Auto scroll
  useEffect(() => {
    const el = document.getElementById("chat-end");
    el?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const dashboardData = {
  users: [
    { name: "John", status: "active", activity: 80, lastLogin: "2026-04-10" },
    { name: "Sarah", status: "inactive", activity: 10, lastLogin: "2026-03-01" },
    { name: "Mike", status: "active", activity: 60, lastLogin: "2026-04-15" },
    { name: "Emma", status: "inactive", activity: 5, lastLogin: "2026-02-20" }
  ],
  stats: {
    totalUsers: 4,
    activeUsers: 2,
    inactiveUsers: 2,
  }
};
  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { role: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    // Temporary typing indicator
    setMessages((prev) => [...prev, { role: "ai", text: "Typing..." }]);

    try {
     const res = await askAI(input, dashboardData);

      // Remove "Typing..."
      setMessages((prev) => prev.slice(0, -1));

      const aiMsg = { role: "ai", text: res.reply };
      setMessages((prev) => [...prev, aiMsg]);

      // 🔥 Handle actions
      switch (res.action) {
        case "NAVIGATE_USERS":
          navigate("/users");
          break;
        case "NAVIGATE_DASHBOARD":
          navigate("/");
          break;
        case "NAVIGATE_SETTINGS":
          navigate("/settings");
          break;
        default:
          break;
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: "Something went wrong." },
      ]);
    }

    setLoading(false);
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 bg-black text-white px-5 py-3 rounded-full shadow-xl hover:scale-105 transition z-50"
      >
        AI
      </button>

      {/* Chat Panel */}
      {open && (
        <div className="fixed right-6 top-6 h-[90vh] w-[340px] backdrop-blur-xl bg-white/70 border border-white/30 shadow-2xl rounded-2xl flex flex-col z-50 overflow-hidden">

          {/* Header */}
          <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between bg-white/40 backdrop-blur-md">
            <h2 className="font-semibold text-md tracking-tight">
              AI Assistant
            </h2>

            <button
              onClick={() => setOpen(false)}
              className="text-gray-500 hover:text-black text-sm"
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`px-4 py-2 rounded-2xl text-sm max-w-[80%] shadow-sm ${
                    msg.role === "user"
                      ? "bg-black text-white rounded-br-md"
                      : "bg-white/80 border border-gray-200 text-gray-800 rounded-bl-md"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            <div id="chat-end" />
          </div>

          {/* Input */}
          <div className="p-3 border-t border-gray-200 bg-white/50 backdrop-blur-md">
            <div className="flex items-center gap-2 bg-white rounded-full px-3 py-2 shadow-inner border">
              <input
                className="flex-1 bg-transparent text-sm outline-none"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything..."
                onKeyDown={(e) => {
                  if (e.key === "Enter") sendMessage();
                }}
              />

              <button
                onClick={sendMessage}
                disabled={loading}
                className="bg-black text-white px-4 py-1.5 rounded-full text-sm hover:opacity-90 transition disabled:opacity-50"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}