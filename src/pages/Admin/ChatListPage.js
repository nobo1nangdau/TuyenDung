// src/pages/admin/ChatListPage.jsx
import React, { useEffect, useState } from "react";
import { db } from "../../actions/firebase";
import { ref, onValue, remove } from "firebase/database"; 
import { useNavigate } from "react-router-dom";
import "../../styles/assets/scss/ChatListPage.scss"; 
import { useToast } from "../../components/Alert/ToastContext";

export default function ChatListPage() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();
  const { showToast } = useToast();
  const companyId = Number(localStorage.getItem("companyId")) || 1; 

  useEffect(() => {
    const chatRef = ref(db, `chats/${companyId}`);
    onValue(chatRef, (snapshot) => {
      const data = snapshot.val() || {};
      const names = Object.keys(data).map((k) => decodeURIComponent(k));
      
      const usersWithStatus = names.map((name, index) => ({
        name,
        // Phòng chat đầu tiên mặc định là "chưa đọc"
        isUnread: index === 0 
      }));
      
      setUsers(usersWithStatus);
    });
  }, [companyId]);

  const handleDeleteChat = async (userName, event) => {
    event.stopPropagation(); 

    if (window.confirm(`Bạn có chắc chắn muốn xóa phòng chat với ${userName}? Hành động này không thể hoàn tác.`)) {
      try {
        const encodedName = encodeURIComponent(userName);
        const chatRoomRef = ref(db, `chats/${companyId}/${encodedName}`);
        await remove(chatRoomRef);

        showToast(`Phòng chat với ${userName} đã được xóa thành công.`, "success");
      } catch (error) {
        console.error("Lỗi khi xóa phòng chat:", error);
        showToast("Xóa thất bại. Vui lòng kiểm tra console.", "error");
      }
    }
  };

  return (
    <div className="chat-list-page">
      <h2 className="chat-list-page__header">📩 Tin nhắn từ ứng viên</h2>
      
      <div className="chat-list-page__container">
        {users.length === 0 && (
          <div className="chat-list-page__empty-state">
            Chưa có tin nhắn nào từ ứng viên.
          </div>
        )}
        
        <div className="chat-list-page__list">
          {users.map((u) => (
            <div 
              key={u.name} 
              onClick={() => navigate(`/admin/chat/${encodeURIComponent(u.name)}`)}
              className={`chat-list-item ${u.isUnread ? 'chat-list-item--unread' : ''}`}
            >
              <div className="chat-list-item__info">
                <span className="chat-list-item__icon">👤</span>
                <span className="chat-list-item__name">{u.name}</span>
                {u.isUnread && <span className="chat-list-item__badge">Mới</span>}
              </div>
              
              <button 
                className="chat-list-item__delete-btn" 
                onClick={(e) => handleDeleteChat(u.name, e)}
                title={`Xóa phòng chat với ${u.name}`}
              >
                🗑️
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
