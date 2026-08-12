import ChatArea from "@/components/chat/ChatArea";
import LeftSideBar from "@/components/common/LeftSideBar";
import NavBar from "@/components/common/NavBar";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";

const HomePage = () => {
  const { user, loading } = useAuth();

  const [currentChat, setCurrentChat] = useState(null);

  // Used to tell Sidebar to fetch history again
  const [historyRefresh, setHistoryRefresh] = useState(0);

  // =========================
  // HISTORY CHAT SELECTED
  // =========================

  const handleChatSelect = (chat) => {
    console.log("Selected chat:", chat);

    setCurrentChat(chat);
  };

  // =========================
  // NEW CHAT
  // =========================

  const handleNewChat = () => {
    console.log("Starting new chat");

    setCurrentChat(null);
  };

  // =========================
  // CHAT CREATED
  // =========================

  const handleChatCreated = () => {
    console.log("Refreshing history...");

    setHistoryRefresh((prev) => prev + 1);
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-white">
        <p className="text-sm text-zinc-500">
          Loading...
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col bg-white">

      <NavBar user={user} />

      <div className="flex flex-1 overflow-hidden">

        <LeftSideBar
          onChatSelect={handleChatSelect}
          onNewChat={handleNewChat}
          historyRefresh={historyRefresh}
        />

        <ChatArea
          currentChat={currentChat}
          onChatCreated={handleChatCreated}
        />

      </div>

    </div>
  );
};

export default HomePage;