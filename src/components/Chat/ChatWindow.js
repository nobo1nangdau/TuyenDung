// src/components/ChatWindow.jsx
import React, { useEffect, useState, useRef } from "react";
import { db } from "../../actions/firebase";
import { ref, push, onChildAdded } from "firebase/database";
// Import file SCSS
import "../../styles/assets/scss/ChatWindow.scss"; 

/*
  Props:
   - companyId (number)
   - onClose()
*/

export default function ChatWindow({ companyId, onClose }) {
  const [name, setName] = useState(localStorage.getItem("chatName") || "");
  const [inputName, setInputName] = useState("");
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const messagesEndRef = useRef(null);
  const roomPath = name ? `chats/${companyId}/${encodeURIComponent(name)}` : null;

  useEffect(() => {
    // scroll khi messages thay đổi
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (!name) return;

    const chatRef = ref(db, roomPath);

    setMessages([]); // reset
    const listener = onChildAdded(chatRef, (snap) => {
      const val = snap.val();
      setMessages((prev) => [...prev, val]);
    });
    
    // Cleanup listener khi component unmount
    return () => {
        // Firebase onChildAdded không trả về hàm hủy, nhưng nếu bạn dùng onValue,
        // bạn có thể trả về hàm hủy. Ở đây, ta giữ nguyên cách dùng onChildAdded.
    }
  }, [name, roomPath]);

  const startChat = () => {
    if (!inputName.trim()) return;
    const cleanName = inputName.trim().substring(0, 50); // Giới hạn ký tự
    localStorage.setItem("chatName", cleanName);
    setName(cleanName);
    setInputName("");
  };

  const send = async () => {
    if (!text.trim() || !name) return;
    const chatRef = ref(db, roomPath);
    await push(chatRef, {
      sender: "user",
      content: text.trim(),
      createdAt: new Date().toISOString(),
    });
    setText("");
  };

  // UI
  return (
    <div className="chat-window">
      {/* Header */}
      <div className="chat-window__header">
        <div className="chat-window__title">Hỗ trợ Trực tuyến</div>
        <div className="chat-window__actions">
          {name && ( // Chỉ hiện nút Reset khi đã có tên
            <button 
              onClick={() => { localStorage.removeItem("chatName"); setName(""); }} 
              title="Thay đổi Tên" 
              className="chat-window__action-btn"
            >
              <span className="icon">⟳</span>
            </button>
          )}
          <button 
            onClick={onClose} 
            title="Đóng cửa sổ chat" 
            className="chat-window__action-btn"
          >
            <span className="icon">✕</span>
          </button>
        </div>
      </div>

      {!name ? (
        // Start Chat Screen
        <div className="chat-start-screen">
          <p className="chat-start-screen__prompt">
            Vui lòng **nhập tên của bạn** để chúng tôi có thể hỗ trợ tốt nhất!
          </p>
          <input
            className="chat-start-screen__input"
            value={inputName}
            onChange={(e) => setInputName(e.target.value)}
            placeholder="Ví dụ: Hoàng Văn Nam"
            onKeyDown={(e) => e.key === "Enter" && startChat()}
          />
          <div className="chat-start-screen__buttons">
            <button 
              onClick={startChat} 
              className="btn btn--primary"
              disabled={!inputName.trim()}
            >
              Bắt đầu Trò chuyện
            </button>
            <button 
              onClick={onClose} 
              className="btn btn--secondary"
            >
              Để sau
            </button>
          </div>
        </div>
      ) : (
        // Main Chat Screen
        <>
          <div className="chat-status-bar">
            Bạn đang trò chuyện tư cách: <strong>{name}</strong>
          </div>

          {/* Message Area */}
          <div className="chat-messages-area">
            {messages.length === 0 && <div className="chat-messages-area__empty">Chào bạn! Chúng tôi sẵn sàng hỗ trợ bạn.</div>}
            {messages.map((m, idx) => (
              <div 
                key={idx} 
                className={`chat-message-row chat-message-row--${m.sender}`}
              >
                <div className="chat-message-bubble">
                  <div className="chat-message-bubble__content">{m.content}</div>
                  <div className="chat-message-bubble__timestamp">
                    {new Date(m.createdAt).toLocaleTimeString('vi-VN', {hour: '2-digit', minute:'2-digit'})}
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="chat-input-area">
            <input
              className="chat-input-area__input"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Nhập tin nhắn..."
            />
            <button 
              onClick={send} 
              className="btn btn--send" 
              disabled={!text.trim()}
            >
              Gửi
            </button>
          </div>
        </>
      )}
    </div>
  );
}