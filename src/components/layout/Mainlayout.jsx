import { useState, useRef, useEffect } from "react";
import Message from "../chats/Message";

const API_KEY = import.meta.env.VITE_GROQ_API_KEY;
const STORAGE_KEY = "my-ai-chat-history";

function MainLayout() {
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  }, [messages, loading]);

  function handleNewChat() {
    setMessages([]);
    localStorage.removeItem(STORAGE_KEY);
  }

  async function handleSend() {
    if (!input.trim() || loading) return;

    const userMessage = { role: "user", content: input };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${API_KEY}`,
          },
          body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            messages: newMessages.map((m) => ({
              role: m.role === "user" ? "user" : "assistant",
              content: m.content,
            })),
          }),
        }
      );

      const data = await response.json();
      const reply =
        data?.choices?.[0]?.message?.content ||
        "Sorry, I couldn't generate a response.";

      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Error: " + err.message },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") handleSend();
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        fontFamily: "'Segoe UI', system-ui, sans-serif",
        background: "#16161d",
      }}
    >
      <header
        style={{
          padding: "1.1rem 1.5rem",
          background: "linear-gradient(135deg, #1e1b2e, #2a1f3d)",
          borderBottom: "1px solid #2f2f3a",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: "1.3rem",
            color: "#f0f0f5",
            fontWeight: 700,
            letterSpacing: "0.3px",
          }}
        >
          ✨ My AI
        </h1>
        <button
          onClick={handleNewChat}
          style={{
            padding: "0.5rem 1rem",
            borderRadius: "1.5rem",
            border: "1px solid #4f46e5",
            background: "transparent",
            color: "#c4b5fd",
            fontSize: "0.85rem",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          + New Chat
        </button>
      </header>

      <main
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "1.25rem 0",
          maxWidth: "700px",
          width: "100%",
          margin: "0 auto",
        }}
      >
        {messages.length === 0 && (
          <div style={{ textAlign: "center", marginTop: "3rem", color: "#6b6b78" }}>
            <p style={{ fontSize: "1rem" }}>👋 Start a conversation below</p>
          </div>
        )}
        {messages.map((msg, i) => (
          <Message key={i} role={msg.role} content={msg.content} />
        ))}
        {loading && <Message role="assistant" content="Thinking..." />}
        <div ref={bottomRef} />
      </main>

      <footer
        style={{
          padding: "1rem 1.25rem",
          background: "#1c1c24",
          borderTop: "1px solid #2f2f3a",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: "0.6rem",
            maxWidth: "700px",
            margin: "0 auto",
          }}
        >
          <input
            type="text"
            placeholder="Type a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            style={{
              flex: 1,
              padding: "0.75rem 1.2rem",
              borderRadius: "2rem",
              border: "1px solid #35353f",
              outline: "none",
              fontSize: "0.95rem",
              backgroundColor: "#26262f",
              color: "#f0f0f5",
            }}
          />
          <button
            onClick={handleSend}
            disabled={loading}
            style={{
              padding: "0.75rem 1.6rem",
              borderRadius: "2rem",
              border: "none",
              background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
              color: "white",
              fontWeight: 600,
              cursor: loading ? "not-allowed" : "pointer",
              opacity: loading ? 0.6 : 1,
              boxShadow: "0 2px 10px rgba(124,58,237,0.4)",
            }}
          >
            Send
          </button>
        </div>
      </footer>
    </div>
  );
}

export default MainLayout;