import { useState } from "react";
import "./LeftSideBar.css";

function Sidebar({ onNewChat }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeChat, setActiveChat] = useState(1);

  const chats = [
    { id: 1, title: "How does JWT authentication work?" },
    { id: 2, title: "Prisma with PostgreSQL" },
    { id: 3, title: "React sidebar design" },
    { id: 4, title: "Explain Node.js streams" },
    { id: 5, title: "Daily Temperatures LeetCode" },
    { id: 6, title: "Supabase authentication" },
    { id: 7, title: "Operating Systems notes" },
  ];

  return (
    <>
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`sidebar ${sidebarOpen ? "open" : "closed"}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <div className="logo">AI</div>
          </div>

          <button
            className="collapse-btn"
            onClick={() => setSidebarOpen(false)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M19 12H5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />

              <path
                d="M12 19L5 12L12 5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        <div className="sidebar-actions">
          <button className="new-chat-btn" onClick={onNewChat}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 5V19"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />

              <path
                d="M5 12H19"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>

            <span>New chat</span>
          </button>
          <button className="search-btn">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
              <circle
                cx="11"
                cy="11"
                r="7"
                stroke="currentColor"
                strokeWidth="2"
              />

              <path
                d="M20 20L16 16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>

            <span>Search chats</span>

            <kbd>⌘ K</kbd>
          </button>
        </div>

        <div className="recent-section">
          <div className="recent-title">Recent</div>

          <div className="chat-list">
            {chats.map((chat) => (
              <button
                key={chat.id}
                className={`chat-item ${
                  activeChat === chat.id ? "active" : ""
                }`}
                onClick={() => setActiveChat(chat.id)}
              >
                <svg
                  className="chat-icon"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M20 11.5C20 15.64 16.64 19 12.5 19H7L3 21L4.5 17C3.55 15.48 3 13.58 3 11.5C3 7.36 6.36 4 10.5 4H12.5C16.64 4 20 7.36 20 11.5Z"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                  />
                </svg>

                <span className="chat-title">{chat.title}</span>

                <span className="chat-menu">⋯</span>
              </button>
            ))}
          </div>
        </div>

        <div className="sidebar-user">
          <button className="user-btn">
            <div className="user-avatar">A</div>

            <div className="user-details">
              <span className="user-name">Abhishek</span>

              <span className="user-plan">Free plan</span>
            </div>

            <span className="user-more">⋯</span>
          </button>
        </div>
      </aside>

      {!sidebarOpen && (
        <button
          className="open-sidebar-btn"
          onClick={() => setSidebarOpen(true)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path
              d="M4 6H20"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />

            <path
              d="M4 12H20"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />

            <path
              d="M4 18H20"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      )}
    </>
  );
}

export default Sidebar;
