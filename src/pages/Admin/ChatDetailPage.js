// src/pages/admin/ChatDetailPage.jsx
import React, { useEffect, useState, useRef } from "react";
import { db } from "../../actions/firebase";
import { ref, onChildAdded, push } from "firebase/database";
import { useParams, Link } from "react-router-dom"; // Thêm Link để quay lại
// Import file SCSS
import "../../styles/assets/scss/ChatDetailPage.scss"; 

export default function ChatDetailPage() {
  const { name: encodedName } = useParams();
  const name = decodeURIComponent(encodedName);
  const companyId = Number(localStorage.getItem("companyId")) || 1;

  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const chatRef = ref(db, `chats/${companyId}/${encodeURIComponent(name)}`);
    setMessages([]);
    onChildAdded(chatRef, (snap) => {
      setMessages((prev) => [...prev, snap.val()]);
    });
  }, [companyId, name]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = async () => {
    if (!text.trim()) return;
    const chatRef = ref(db, `chats/${companyId}/${encodeURIComponent(name)}`);
    await push(chatRef, {
      sender: "company", // Admin gửi tin nhắn
      content: text.trim(),
      createdAt: new Date().toISOString()
    });
    setText("");
  };

  return (
    <div className="chat-detail-page">
      <div className="chat-detail-page__header-container">
        <Link to="/admin/messages" className="chat-detail-page__back-link">
          {"< Quay lại danh sách"}
        </Link>
        <h2 className="chat-detail-page__title">Chat với: <span className="chat-detail-page__username">{name}</span></h2>
      </div>

      {/* Message Area */}
      <div className="chat-area">
        {messages.map((m, i) => (
          <div 
            key={i} 
            className={`message-row message-row--${m.sender === "company" ? "admin" : "user"}`}
          >
            <div className="message-bubble">
              <div className="message-bubble__content">{m.content}</div>
              <div className="message-bubble__timestamp">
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
          placeholder="Trả lời ứng viên..." 
        />
        <button 
          onClick={send} 
          className="btn btn--send"
          disabled={!text.trim()}
        >
          Gửi
        </button>
      </div>
    </div>
  );
}