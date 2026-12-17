
import { useState } from "react";
import { Bot, Send, User, Sparkles } from "lucide-react";

interface Message {
  id: number;
  text: string;
  sender: "user" | "ai";
}

function AIChat() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! Welcome to VisionX AI. How can I help you today?",
      sender: "ai",
    },
  ]);

  const handleSend = () => {
    if (!message.trim()) return;

    const newMessage: Message = {
      id: Date.now(),
      text: message,
      sender: "user",
    };

    setMessages((previous) => [...previous, newMessage]);
    setMessage("");
  };

  return (
    <div style={{
      minHeight: "100vh",
      padding: "30px",
      background: "#10051f",
      color: "white",
      display: "flex",
      flexDirection: "column",
    }}>
      <h1 style={{ fontSize: "28px", marginBottom: "8px" }}>
        AI Assistant
      </h1>

      <p style={{ color: "#a99bbd", marginBottom: "25px" }}>
        Chat with VisionX AI Assistant
      </p>

      <div style={{
        flex: 1,
        minHeight: "400px",
        background: "#1b1030",
        border: "1px solid #35234f",
        borderRadius: "16px",
        padding: "25px",
        display: "flex",
        flexDirection: "column",
        gap: "20px",
      }}>
        {messages.map((item) => (
          <div
            key={item.id}
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "12px",
              justifyContent:
                item.sender === "user" ? "flex-end" : "flex-start",
            }}
          >
            {item.sender === "ai" && (
              <Bot color="#a78bfa" size={25} />
            )}

            <div style={{
              maxWidth: "70%",
              padding: "14px 18px",
              borderRadius: "12px",
              background:
                item.sender === "user" ? "#6d28d9" : "#302044",
              lineHeight: 1.6,
            }}>
              {item.text}
            </div>

            {item.sender === "user" && (
              <User color="#c4b5fd" size={25} />
            )}
          </div>
        ))}
      </div>

      <div style={{
        display: "flex",
        gap: "12px",
        marginTop: "20px",
        background: "#1b1030",
        padding: "12px",
        borderRadius: "14px",
        border: "1px solid #35234f",
      }}>
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSend();
          }}
          placeholder="Ask anything..."
          style={{
            flex: 1,
            background: "transparent",
            border: "none",
            outline: "none",
            color: "white",
            fontSize: "15px",
            padding: "10px",
          }}
        />

        <button
          onClick={handleSend}
          style={{
            background: "#7c3aed",
            color: "white",
            border: "none",
            borderRadius: "10px",
            padding: "12px 20px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <Send size={17} />
          Send
        </button>
      </div>

      <p style={{
        color: "#88799c",
        fontSize: "12px",
        textAlign: "center",
        marginTop: "12px",
      }}>
        <Sparkles size={12} style={{ display: "inline" }} /> VisionX AI Chat
        — Demo interface. Backend AI connection pending.
      </p>
    </div>
  );
}

export default AIChat;
