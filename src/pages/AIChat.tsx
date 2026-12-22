
import { useEffect, useState, type CSSProperties } from "react";
import { Bot, Send, User, Sparkles } from "lucide-react";

interface Message {
  id: number;
  text: string;
  sender: "user" | "ai";
}

interface AnalysisHistory {
  id: string;
  type: "AI Chat";
  fileName: string;
  status: string;
  createdAt: string;
}

const HISTORY_KEY = "visionx-analysis-history";
const CHAT_KEY = "visionx-ai-chat-messages";

const welcomeMessage: Message = {
  id: 1,
  text: "Hello! Welcome to VisionX AI. How can I help you today?",
  sender: "ai",
};

// Load saved chat messages
function getSavedMessages(): Message[] {
  try {
    const saved = localStorage.getItem(CHAT_KEY);

    if (saved) {
      const parsed = JSON.parse(saved);

      if (
        Array.isArray(parsed) &&
        parsed.every(
          (item) =>
            typeof item.id === "number" &&
            typeof item.text === "string" &&
            ["user", "ai"].includes(item.sender)
        )
      ) {
        return parsed;
      }
    }
  } catch (error) {
    console.error("Unable to load chat history:", error);
  }

  return [welcomeMessage];
}

// Save user message to shared Analysis History
function saveChatHistory(text: string): boolean {
  try {
    const saved = localStorage.getItem(HISTORY_KEY);
    const parsed = saved ? JSON.parse(saved) : [];

    const existingHistory: AnalysisHistory[] = Array.isArray(parsed)
      ? parsed.filter(
          (item) =>
            item &&
            typeof item.id === "string" &&
            ["Image", "Video", "AI Chat"].includes(item.type) &&
            typeof item.fileName === "string" &&
            typeof item.createdAt === "string"
        )
      : [];

    const newRecord: AnalysisHistory = {
      id: `chat-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type: "AI Chat",
      fileName: text.length > 80
        ? `${text.substring(0, 80)}...`
        : text,
      status: "Message sent (Demo)",
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(
      HISTORY_KEY,
      JSON.stringify([newRecord, ...existingHistory])
    );

    // Notify AnalysisHistory and Dashboard components
    window.dispatchEvent(new Event("visionx-history-updated"));

    return true;
  } catch (error) {
    console.error("Unable to save chat history:", error);
    return false;
  }
}

function AIChat() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>(getSavedMessages);

  // Save conversation messages whenever chat changes
  useEffect(() => {
    try {
      localStorage.setItem(CHAT_KEY, JSON.stringify(messages));
    } catch (error) {
      console.error("Unable to save conversation:", error);
    }
  }, [messages]);

  // Send message
  const handleSend = () => {
    const trimmedMessage = message.trim();

    if (!trimmedMessage) return;

    const newMessage: Message = {
      id: Date.now(),
      text: trimmedMessage,
      sender: "user",
    };

    // Update chat conversation
    setMessages((previous) => [...previous, newMessage]);

    // Save to shared analysis history
    saveChatHistory(trimmedMessage);

    // Clear input
    setMessage("");
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>AI Assistant</h1>

      <p style={styles.subtitle}>
        Chat with VisionX AI Assistant
      </p>

      {/* CHAT MESSAGES */}
      <div style={styles.chatBox}>
        {messages.map((item) => (
          <div
            key={item.id}
            style={{
              ...styles.messageRow,
              justifyContent:
                item.sender === "user" ? "flex-end" : "flex-start",
            }}
          >
            {item.sender === "ai" && (
              <Bot color="var(--vx-accent)" size={25} />
            )}

            <div
              style={{
                ...styles.messageBubble,
                background:
                  item.sender === "user" ? "var(--vx-brand-button)" : "var(--vx-surface-hover)",
              }}
            >
              {item.text}
            </div>

            {item.sender === "user" && (
              <User color="var(--vx-accent-soft)" size={25} />
            )}
          </div>
        ))}
      </div>

      {/* MESSAGE INPUT */}
      <div style={styles.inputContainer}>
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSend();
            }
          }}
          placeholder="Ask anything..."
          style={styles.input}
        />

        <button
          onClick={handleSend}
          disabled={!message.trim()}
          style={{
            ...styles.sendButton,
            opacity: message.trim() ? 1 : 0.5,
            cursor: message.trim() ? "pointer" : "not-allowed",
          }}
        >
          <Send size={17} />
          Send
        </button>
      </div>

      <p style={styles.footer}>
        <Sparkles size={12} style={{ display: "inline" }} /> VisionX AI Chat
        — Demo interface. Backend AI connection pending.
      </p>
    </div>
  );
}

const styles: Record<string, CSSProperties> = {
  container: {
    minHeight: "100vh",
    padding: "30px",
    background: "var(--vx-page-bg)",
    color: "var(--vx-text)",
    display: "flex",
    flexDirection: "column",
  },

  heading: {
    fontSize: "28px",
    marginBottom: "8px",
  },

  subtitle: {
    color: "var(--vx-muted)",
    marginBottom: "25px",
  },

  chatBox: {
    flex: 1,
    minHeight: "400px",
    background: "var(--vx-surface-raised)",
    border: "1px solid var(--vx-surface-hover)",
    borderRadius: "16px",
    padding: "25px",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    overflowY: "auto",
  },

  messageRow: {
    display: "flex",
    alignItems: "flex-start",
    gap: "12px",
  },

  messageBubble: {
    maxWidth: "70%",
    padding: "14px 18px",
    borderRadius: "12px",
    lineHeight: 1.6,
    wordBreak: "break-word",
    whiteSpace: "pre-wrap",
  },

  inputContainer: {
    display: "flex",
    gap: "12px",
    marginTop: "20px",
    background: "var(--vx-surface-raised)",
    padding: "12px",
    borderRadius: "14px",
    border: "1px solid var(--vx-surface-hover)",
  },

  input: {
    flex: 1,
    minWidth: 0,
    background: "transparent",
    border: "none",
    outline: "none",
    color: "var(--vx-text)",
    fontSize: "15px",
    padding: "10px",
  },

  sendButton: {
    background: "var(--vx-brand-fill)",
    color: "var(--vx-text)",
    border: "none",
    borderRadius: "10px",
    padding: "12px 20px",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },

  footer: {
    color: "var(--vx-subtle)",
    fontSize: "12px",
    textAlign: "center",
    marginTop: "12px",
  },
};

export default AIChat;
