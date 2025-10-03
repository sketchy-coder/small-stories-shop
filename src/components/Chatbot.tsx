import { useState } from "react";
import styles from "@/styles/Chatbot.module.css";
import { FiMessageSquare, FiX } from "react-icons/fi"; // modern icons

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ sender: string; text: string }[]>([]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { sender: "user", text: input }]);
    setInput("");
    
    // For now just auto-reply
    // Auto-reply (placeholder)
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "Thanks for reaching out! 👋 We'll respond soon." }
      ]);
    }, 800);
  };

 return (
    <div className={styles.chatbot}>
      {/* Floating Toggle Button */}
      <button className={styles.chatButton} onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <FiX size={26} /> : <FiMessageSquare size={26} />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className={`${styles.chatWindow} ${styles.slideUp}`}>
          <div className={styles.chatHeader}>
            <h3>Small Stories Chat</h3>
            <button onClick={() => setIsOpen(false)} className={styles.closeBtn}>
              ×
            </button>
          </div>

          <div className={styles.chatBody}>
            {messages.map((msg, i) => (
              <div
                key={i}
                className={msg.sender === "user" ? styles.userMsg : styles.botMsg}
              >
                {msg.text}
              </div>
            ))}
          </div>

          <div className={styles.chatInput}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <button onClick={handleSend}>➤</button>
          </div>
        </div>
      )}
    </div>
  );
}