import ReactMarkdown from "react-markdown";

function Message({ role, content }) {
  const isUser = role === "user";

  return (
    <div
      style={{
        display: "flex",
        justifyContent: isUser ? "flex-end" : "flex-start",
        alignItems: "flex-end",
        gap: "0.5rem",
        marginBottom: "0.9rem",
        padding: "0 1rem",
        animation: "fadeIn 0.25s ease",
      }}
    >
      {!isUser && (
        <div
          style={{
            width: "28px",
            height: "28px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #a78bfa, #6366f1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            fontSize: "0.75rem",
            fontWeight: 700,
            flexShrink: 0,
          }}
        >
          AI
        </div>
      )}

      <div
        style={{
          maxWidth: "68%",
          padding: "0.7rem 1.1rem",
          borderRadius: "1.3rem",
          borderBottomRightRadius: isUser ? "0.3rem" : "1.3rem",
          borderBottomLeftRadius: isUser ? "1.3rem" : "0.3rem",
          background: isUser
            ? "linear-gradient(135deg, #7c3aed, #4f46e5)"
            : "#2a2a35",
          color: isUser ? "white" : "#e5e5ea",
          fontSize: "0.95rem",
          lineHeight: "1.45",
          boxShadow: isUser
            ? "0 2px 10px rgba(124,58,237,0.4)"
            : "0 1px 4px rgba(0,0,0,0.3)",
          border: isUser ? "none" : "1px solid #3a3a45",
        }}
      >
        {isUser ? (
          content
        ) : (
          <div className="markdown-body">
            <ReactMarkdown>{content}</ReactMarkdown>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .markdown-body p { margin: 0 0 0.5rem 0; }
        .markdown-body p:last-child { margin-bottom: 0; }
        .markdown-body pre {
          background: #1a1a22;
          padding: 0.6rem;
          borderRadius: 0.5rem;
          overflowX: auto;
        }
        .markdown-body code {
          background: #1a1a22;
          padding: 0.15rem 0.35rem;
          borderRadius: 0.3rem;
          fontSize: 0.85em;
        }
        .markdown-body ul, .markdown-body ol {
          paddingLeft: 1.2rem;
        }
      `}</style>
    </div>
  );
}

export default Message;