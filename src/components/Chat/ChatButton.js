// src/components/ChatButton.jsx
import React, { useState } from "react";
import ChatWindow from "./ChatWindow";
// Import file SCSS
import "../../styles/assets/scss/ChatButton.scss"; 
// Hoặc đường dẫn tương ứng với cấu trúc thư mục của bạn

export default function ChatButton({ companyId }) {
  const [open, setOpen] = useState(false);

  // Biểu tượng Chat Icon (có thể thay bằng icon SVG/Font-icon đẹp hơn)
  const ChatIcon = open ? "❌" : "💬"; 

  return (
    <>
      <div
        className={`chat-button ${open ? 'chat-button--active' : ''}`}
        onClick={() => setOpen((s) => !s)}
        title={open ? "Đóng cửa sổ chat" : "Chat với công ty"}
      >
        {ChatIcon}
      </div>

      {open && <ChatWindow companyId={companyId} onClose={() => setOpen(false)} />}
    </>
  );
}