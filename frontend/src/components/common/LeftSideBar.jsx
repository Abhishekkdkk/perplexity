import { useEffect, useState } from "react";
import "./LeftSideBar.css";
import axios from "axios";
import { useAuth } from "@/context/AuthContext";

function LeftSideBar({ onNewChat, onChatSelect, historyRefresh }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [activeChat, setActiveChat] = useState(null);

  const [chats, setChats] = useState([]);

  const [loading, setLoading] = useState(true);

  // Search state
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const { session } = useAuth();

  const accessToken = session?.access_token;

  const API_URL = import.meta.env.VITE_BACKEND_BASE_URL;

  // =====================================================
  // FETCH CHAT HISTORY
  // =====================================================

 useEffect(() => {
  const fetchHistory = async () => {
    if (!accessToken) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      const response = await axios.get(
        `${API_URL}/api/history`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      setChats(response.data.history || []);
    } catch (error) {
      console.error(
        "Failed to fetch chat history:",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  fetchHistory();
}, [accessToken, API_URL, historyRefresh]);

  // =====================================================
  // LOAD SELECTED CHAT
  // =====================================================

  const handleChatClick = async (chatId) => {
    if (!accessToken) {
      console.log("No access token");
      return;
    }

    try {
      setActiveChat(chatId);

      console.log("Loading chat:", chatId);

      const response = await axios.get(`${API_URL}/api/history/${chatId}`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      console.log("Loaded chat:", response.data);

      // Send selected conversation to HomePage
      if (onChatSelect) {
        onChatSelect(response.data);
      }

      // Close search after selecting a chat
      setSearchOpen(false);
      setSearchQuery("");
    } catch (error) {
      console.error("Failed to load selected chat:", error);
    }
  };

  // =====================================================
  // NEW CHAT
  // =====================================================

  const handleNewChat = () => {
    setActiveChat(null);

    setSearchOpen(false);
    setSearchQuery("");

    if (onNewChat) {
      onNewChat();
    }
  };

  // =====================================================
  // SEARCH
  // =====================================================

  const handleSearchClick = () => {
    setSearchOpen((prev) => !prev);

    // Clear search when closing
    if (searchOpen) {
      setSearchQuery("");
    }
  };

  // =====================================================
  // FILTER CHATS
  // =====================================================

  const filteredChats = chats.filter((chat) => {
    if (!searchQuery.trim()) {
      return true;
    }

    return (chat.title || "New chat")
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
  });

  return (
    <>
      {/* =================================================
          OVERLAY
      ================================================= */}

      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* =================================================
          SIDEBAR
      ================================================= */}

      <aside className={`sidebar ${sidebarOpen ? "open" : "closed"}`}>
        {/* =================================================
            HEADER
        ================================================= */}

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

        {/* =================================================
            SIDEBAR ACTIONS
        ================================================= */}

        <div className="sidebar-actions">
          {/* NEW CHAT */}

          <button className="new-chat-btn" onClick={handleNewChat}>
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

          {/* SEARCH BUTTON */}

          <button className="search-btn" onClick={handleSearchClick}>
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

          {/* =================================================
              SEARCH INPUT
          ================================================= */}

          {searchOpen && (
            <div className="history-search-box">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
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

              <input
                autoFocus
                type="text"
                placeholder="Search chats..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />

              {searchQuery && (
                <button
                  className="clear-search"
                  onClick={() => setSearchQuery("")}
                >
                  ×
                </button>
              )}
            </div>
          )}
        </div>

        {/* =================================================
            RECENT
        ================================================= */}

        <div className="recent-section">
          <div className="recent-title">
            {searchOpen ? "Search results" : "Recent"}
          </div>

          <div className="chat-list">
            {/* LOADING */}

            {loading ? (
              <div className="history-loading">Loading chats...</div>
            ) : filteredChats.length === 0 ? (
              /* NO RESULTS */

              <div className="no-chats">
                {searchQuery ? "No chats found" : "No chats yet"}
              </div>
            ) : (
              /* CHAT RESULTS */

              filteredChats.map((chat) => (
                <button
                  key={chat.id}
                  type="button"
                  className={`chat-item ${
                    activeChat === chat.id ? "active" : ""
                  }`}
                  onClick={() => handleChatClick(chat.id)}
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

                  <span className="chat-title">{chat.title || "New chat"}</span>

                  <span className="chat-menu">⋯</span>
                </button>
              ))
            )}
          </div>
        </div>

        {/* =================================================
            USER
        ================================================= */}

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

      {/* =================================================
          OPEN SIDEBAR BUTTON
      ================================================= */}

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

export default LeftSideBar;
