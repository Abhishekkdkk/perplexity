import { useState } from "react";
import Message from "./Message";
import UserInput from "./UserInput";
import { apiFetch } from "@/lib/api";

const ChatArea = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSendMessage = async (content) => {
    const userMessage = {
      role: "user",
      content,
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const data = await apiFetch("/perplexity_search", {
        method: "POST",
        body: JSON.stringify({
          query: content,
        }),
      });

      const assistantMessage = {
        role: "assistant",
        content: data.answer,
        sources: data.sources || [],
        followUpQuestions: data.followUpQuestions || [],
      };

      setMessages((prev) => [
        ...prev,
        assistantMessage,
      ]);
    } catch (error) {
      console.error("Chat error:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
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

  return (
    <div className="flex min-w-0 flex-1 flex-col bg-white">

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto">

        <div className="mx-auto flex w-full max-w-4xl flex-col px-4 py-8">

          {messages.length === 0 ? (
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
            <div className="space-y-8">

              {messages.map((message, index) => (
                <Message
                  key={index}
                  message={message}
                  onFollowUp={handleSendMessage}
                />
              ))}

              {loading && (
                <div className="flex items-center gap-1 px-2 py-4">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-zinc-400" />
                  <span
                    className="h-2 w-2 animate-bounce rounded-full bg-zinc-400"
                    style={{ animationDelay: "150ms" }}
                  />
                  <span
                    className="h-2 w-2 animate-bounce rounded-full bg-zinc-400"
                    style={{ animationDelay: "300ms" }}
                  />
                </div>
              )}

            </div>
          )}

        </div>
      </div>

      {/* Input */}
      <UserInput
        onSend={handleSendMessage}
        loading={loading}
      />

    </div>
  );
};

export default ChatArea;