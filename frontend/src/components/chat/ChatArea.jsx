import { useEffect, useState } from "react";
import Message from "./Message";
import UserInput from "./UserInput";
import axios from "axios";
import { useAuth } from "@/context/AuthContext";

const ChatArea = ({ currentChat, onChatCreated }) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [chatId, setChatId] = useState(null);

  const API_URL = import.meta.env.VITE_BACKEND_BASE_URL;

  const { session } = useAuth();
  const token = session?.access_token;

  // =====================================================
  // LOAD HISTORY CHAT
  // =====================================================

  useEffect(() => {
    if (currentChat) {
      console.log("Loading history chat:", currentChat);

      // Set chat ID
      setChatId(currentChat.chatId);

      // Load old messages
      setMessages(currentChat.messages || []);

      // Make sure loading is stopped
      setLoading(false);
    } else {
      // New chat
      setChatId(null);
      setMessages([]);
      setLoading(false);
    }
  }, [currentChat]);

  // =====================================================
  // SEND MESSAGE
  // =====================================================

  const handleSendMessage = async (content) => {
    // Don't allow empty messages
    if (!content?.trim()) {
      return;
    }

    const userMessage = {
      role: "user",
      content,
    };

    // Immediately show user's message
    setMessages((prev) => [...prev, userMessage]);

    setLoading(true);

    try {
      // If chatId exists, continue existing chat.
      // Otherwise create a new chat.
      const url = chatId
        ? `${API_URL}/perplexity_search/${chatId}`
        : `${API_URL}/perplexity_search`;

      const response = await axios.post(
        url,
        {
          query: content,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const data = response.data;

      console.log("Chat response:", data);

      // =================================================
      // SAVE CHAT ID
      // =================================================

      if (!chatId && data.chatId) {
        setChatId(data.chatId);

        // Tell HomePage that a new chat was created
        if (onChatCreated) {
          onChatCreated();
        }
      }
      // =================================================
      // ASSISTANT MESSAGE
      // =================================================

      const assistantMessage = {
        role: "assistant",
        content: data.answer,
        sources: data.sources || [],
        followUpQuestions: data.followUpQuestions || [],
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Chat error:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            error.response?.data?.message ||
            error.message ||
            "Something went wrong.",
          sources: [],
          followUpQuestions: [],
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // UI
  // =====================================================

  return (
    <div className="flex min-w-0 flex-1 flex-col bg-white">
      {/* =================================================
          MESSAGES AREA
      ================================================= */}

      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto flex w-full max-w-4xl flex-col px-4 py-8">
          {messages.length === 0 ? (
            // =========================
            // EMPTY CHAT
            // =========================

            <div className="flex min-h-[60vh] items-center justify-center">
              <div className="text-center">
                <h1 className="text-2xl font-semibold text-zinc-900">
                  How can I help you?
                </h1>

                <p className="mt-2 text-sm text-zinc-500">
                  Ask anything and search the web.
                </p>
              </div>
            </div>
          ) : (
            // =========================
            // MESSAGES
            // =========================

            <div className="space-y-8">
              {messages.map((message, index) => (
                <Message
                  key={index}
                  message={message}
                  onFollowUp={handleSendMessage}
                />
              ))}

              {/* =========================
                  LOADING INDICATOR
              ========================= */}

              {loading && (
                <div className="flex items-center gap-1 px-2 py-4">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-zinc-400" />

                  <span
                    className="h-2 w-2 animate-bounce rounded-full bg-zinc-400"
                    style={{
                      animationDelay: "150ms",
                    }}
                  />

                  <span
                    className="h-2 w-2 animate-bounce rounded-full bg-zinc-400"
                    style={{
                      animationDelay: "300ms",
                    }}
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* =================================================
          INPUT
      ================================================= */}

      <UserInput onSend={handleSendMessage} loading={loading} />
    </div>
  );
};

export default ChatArea;
