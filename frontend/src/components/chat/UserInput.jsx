import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { ArrowUp, Loader2 } from "lucide-react";

const UserInput = ({ onSend, loading = false }) => {
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e?.preventDefault();

    const trimmedMessage = message.trim();

    if (!trimmedMessage || loading) {
      return;
    }

    await onSend(trimmedMessage);

    setMessage("");
  };

  const handleKeyDown = (e) => {
    // Enter = send
    // Shift + Enter = new line
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="bg-white p-4">
      <form
        onSubmit={handleSubmit}
        className="mx-auto flex max-w-4xl items-end gap-3 rounded-3xl border border-zinc-200 bg-zinc-50 px-4 py-3 shadow-sm"
      >
        <Textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask anything..."
          disabled={loading}
          rows={1}
          className="max-h-40 min-h-12 flex-1 resize-none border-0 bg-transparent text-zinc-900 placeholder:text-zinc-400 shadow-none focus-visible:ring-0"
        />

        <Button
          type="submit"
          size="icon"
          disabled={!message.trim() || loading}
          className="h-10 w-10 shrink-0 rounded-full bg-black text-white hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {loading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <ArrowUp className="h-5 w-5" />
          )}
        </Button>
      </form>
    </div>
  );
};

export default UserInput;
