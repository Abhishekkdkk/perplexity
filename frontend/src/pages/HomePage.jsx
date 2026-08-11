import ChatArea from "@/components/chat/ChatArea";
import LeftSideBar from "@/components/common/LeftSideBar";
import NavBar from "@/components/common/NavBar";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";
const HomePage = () => {
  const { user, logout, loading } = useAuth();
  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-white">
        <p className="text-sm text-zinc-500">Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col bg-white">
      <NavBar user={user} />

      <div className="flex flex-1 overflow-hidden">
        <LeftSideBar />

        <ChatArea  />
      </div>
    </div>
  );
};

export default HomePage;
