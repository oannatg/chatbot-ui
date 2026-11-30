"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send } from "lucide-react";

export default function MessageInput({
  onSend,
  isLoading,
}: {
  onSend?: (message: string) => void;
  isLoading: boolean;
}) {
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isLoading || !message.trim()) return;
    if (onSend) {
      onSend(message);
    }
    setMessage("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      e.currentTarget.form?.requestSubmit();
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <div className="relative flex-1">
          <Textarea
            className="flex-1 resize-none text-lg px-5 pr-14 pt-3.5 max-h-32"
            autoComplete="off"
            value={message}
            placeholder="Ask me anything..."
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <Button
            className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer bg-blue-500 mr-2"
            type="submit"
            size="icon"
            disabled={isLoading}
          >
            <Send />
          </Button>
        </div>
      </form>
    </div>
  );
}
